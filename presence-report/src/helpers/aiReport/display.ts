// Prototype: small display helpers for the AI Answers report data
import type { AiReport } from '@/types/aiReport'

/**
 * The name as the AI questions use it ("Blue Ridge Plumbing & Heating"), which reads better than the
 * billing name ("Blue Ridge Plumbing & Heating LLC"). Taken from the services question.
 */
export const getAiDisplayName = (report: AiReport) => {
    const servicesQuestion = report.questions.find((question) => question.qid === 'k1')?.text ?? ''
    const match = servicesQuestion.match(/^What services does (.+) in .+ offer\?$/)

    return match?.[1] ?? report.client.name
}

/** "ASHEVILLE, NC" as "Asheville, NC" */
export const getAiTown = (report: AiReport) =>
    report.client.town.replace(/^(.*?)(, [A-Z]{2})?$/, (_, city: string, state = '') => city.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase()) + state)

export const getAiDomain = (report: AiReport) => {
    try {
        return new URL(report.client.website).hostname.replace(/^www\./, '')
    } catch {
        return report.client.website
    }
}

const monthFormat = new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' })
const dayFormat = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', timeZone: 'America/New_York' })

/** "December 2026", from the send date */
export const getAiMonth = (report: AiReport) => monthFormat.format(new Date(`${report.sendDate}T12:00:00Z`))

/** "Dec 16", when the AIs were asked */
export const getAiCheckedOn = (report: AiReport) => dayFormat.format(new Date(report.run.askedAt))

/** "Dec 16, 2026": when the AIs were asked this month's questions */
export const getAiAskedOn = (report: AiReport) =>
    new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'America/New_York' }).format(new Date(report.run.askedAt))

/** The API says "Named first of 5"; the report just says "Mentioned". Knew-you results stay as they are. */
export const getResultLabel = (result: string) => (result.startsWith('Named ') ? 'Mentioned' : result)

/** "Named first of 5" -> 1, "Named 2nd of 4" -> 2. Null for knew-you results. */
export const getWinPosition = (result: string) => {
    const match = result.match(/^Named (first|\d+)(?:st|nd|rd|th)? of/)

    if (!match) {
        return null
    }

    return match[1] === 'first' ? 1 : Number(match[1])
}
