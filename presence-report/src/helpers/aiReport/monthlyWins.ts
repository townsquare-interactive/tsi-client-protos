// Prototype: wins per month for the By the Numbers chart. The current month is real; past months are made up until the API fills `history`.
import type { AiEngineKey, AiQuestion, AiReport } from '@/types/aiReport'
import { isAllowedPeriod } from '@/helpers/filters/parseFilters'
import { parseFilterDateRange } from '@/helpers/filters/filterDateRange'

export type MonthlyWins = {
    /** "2026-12" */
    key: string
    /** "Dec", or "Jan ’26" when the year needs saying */
    label: string
    /** "December 2026" */
    longLabel: string
    routine: number
    bespoke: number
    byEngine: Partial<Record<AiEngineKey, number>>
    scores: { engine: AiEngineKey; routine: number; bespoke: number }[]
    total: number
    asked: number
    isSample: boolean
}

const SAMPLE_MONTHS = 14

const monthStart = (date: Date, monthsBack = 0) => new Date(date.getFullYear(), date.getMonth() - monthsBack, 1)

/** Same made-up numbers on every load: a slow climb toward this month, with a small wobble */
const sampleWins = (current: number, asked: number, monthsBack: number, seed: number) => {
    const wobble = ((monthsBack * 7 + seed * 5) % 3) - 1
    return Math.max(0, Math.min(asked, Math.round(current * (1 - monthsBack * 0.05) + (current > 0 ? wobble * 0.6 : 0))))
}

export function getMonthlyWins(report: AiReport): MonthlyWins[] {
    const current = new Date(`${report.sendDate}T12:00:00`)
    const engines = report.run.engines

    const scores = engines.map((engine) => {
        const count = (isBespoke: boolean) => {
            const answers = report.questions
                .filter((question) => (question.kind === 'open') === isBespoke)
                .flatMap((question) => question.answers.filter((answer) => answer.engine === engine))
            return { wins: answers.filter((answer) => answer.win).length, asked: answers.length }
        }
        return { engine, routine: count(false), bespoke: count(true) }
    })

    return Array.from({ length: SAMPLE_MONTHS + 1 }, (_, index) => {
        const monthsBack = SAMPLE_MONTHS - index
        const date = monthStart(current, monthsBack)
        const winsFor = (score: { wins: number; asked: number }, seed: number) =>
            monthsBack === 0 ? score.wins : sampleWins(score.wins, score.asked, monthsBack, seed)

        const rows = scores.map((score, i) => ({
            engine: score.engine,
            routine: winsFor(score.routine, i),
            bespoke: winsFor(score.bespoke, i + 1),
            asked: score.routine.asked + score.bespoke.asked,
        }))
        const routine = rows.reduce((sum, row) => sum + row.routine, 0)
        const bespoke = rows.reduce((sum, row) => sum + row.bespoke, 0)
        const month = date.toLocaleDateString('en-US', { month: 'short' })

        return {
            key: `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`,
            label: index === 0 || date.getMonth() === 0 ? `${month} ’${String(date.getFullYear()).slice(2)}` : month,
            longLabel: date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
            routine,
            bespoke,
            byEngine: Object.fromEntries(rows.map((row) => [row.engine, row.routine + row.bespoke])),
            scores: rows,
            total: routine + bespoke,
            asked: rows.reduce((sum, row) => sum + row.asked, 0),
            isSample: monthsBack > 0,
        }
    })
}

/**
 * This month's questions as they'd look in an earlier month: the same questions, with wins that add up to that month's bar in the chart.
 * Past answers have no picture, quote or result line, because there are no real ones to show.
 */
export function getQuestionsForMonth(report: AiReport, month: MonthlyWins): AiQuestion[] {
    if (!month.isSample) return report.questions

    const winners = new Set<string>()
    for (const { engine, routine, bespoke } of month.scores) {
        for (const isBespoke of [false, true]) {
            report.questions
                .filter((question) => (question.kind === 'open') === isBespoke)
                .flatMap((question) => question.answers.filter((answer) => answer.engine === engine))
                .sort((a, b) => Number(b.win) - Number(a.win))
                .slice(0, isBespoke ? bespoke : routine)
                .forEach((answer) => winners.add(answer.answerId))
        }
    }

    return report.questions.map((question) => ({
        ...question,
        answers: question.answers.map((answer) => {
            const win = winners.has(answer.answerId)
            return {
                ...answer,
                answerId: `${month.key}:${answer.answerId}`,
                win,
                // Being mentioned is the win for these, so a lost one can't still count as mentioned
                named: win || (question.kind !== 'open' && answer.named),
                position: win ? answer.position : null,
                picture: null,
                said: undefined,
            }
        }),
    }))
}

/** Keeps the months inside the date bar's choice: "6m", "ytd", "1y", "life" or a custom "Y-m-d:Y-m-d" */
export function filterMonths(months: MonthlyWins[], period: string): MonthlyWins[] {
    if (!isAllowedPeriod(period)) {
        const [start, end] = parseFilterDateRange(period)
        const toKey = (date: Date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
        return start && end ? months.filter(({ key }) => key >= toKey(start) && key <= toKey(end)) : months
    }

    if (period === 'life') return months
    if (period === '1y') return months.slice(-12)
    if (period === 'ytd') return months.filter(({ key }) => key.slice(0, 4) === months[months.length - 1].key.slice(0, 4))
    return months.slice(-6)
}
