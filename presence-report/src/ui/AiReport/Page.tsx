// Prototype: AI Report home page. Questions and the values filled into them live in src/mock/data.ts
import { Fragment, type ReactNode } from 'react'
import Section from '@/components/Section'
import Card from '@/components/Card'
import MainStats from '@/components/MainStats'
import { withRootProvider } from '@/providers/RootProvider'
import clsx from 'clsx'
import {
    aiEngines,
    aiReportChecks,
    aiReportMonth,
    aiReportRotatingQuestions,
    aiReportStandardQuestions,
    aiReportValues,
    type AiCheck,
    type AiCheckStatus,
} from '@/mock/data'

const STATUS: Record<AiCheckStatus, { label: string; icon: string; pill: string }> = {
    correct: {
        label: 'Correct',
        icon: 'fa-circle-check',
        pill: 'tw-bg-emerald-50 tw-text-emerald-700 dark:tw-bg-emerald-950 dark:tw-text-emerald-300',
    },
    incorrect: {
        label: 'Needs fixing',
        icon: 'fa-triangle-exclamation',
        pill: 'tw-bg-orange-50 tw-text-orange-700 dark:tw-bg-orange-950 dark:tw-text-orange-300',
    },
    missing: {
        label: 'Not mentioned',
        icon: 'fa-circle-minus',
        pill: 'tw-bg-slate-100 tw-text-slate-600 dark:tw-bg-slate-800 dark:tw-text-slate-300',
    },
}

function StatusPill({ status }: { status: AiCheckStatus }) {
    const { label, icon, pill } = STATUS[status]

    return (
        <span className={clsx('tw-inline-flex tw-items-center tw-gap-1.5 tw-rounded-full tw-px-2.5 tw-py-0.5 tw-text-xs tw-font-semibold', pill)}>
            <i className={clsx('fa-solid', icon)}></i>
            {label}
        </span>
    )
}

function CheckCell({ engine, check }: { engine: string; check: AiCheck }) {
    return (
        <div className="tw-flex tw-flex-col tw-gap-2 tw-rounded-md tw-border tw-border-slate-200 dark:tw-border-slate-800 tw-p-4">
            <div className="tw-flex tw-items-center tw-justify-between tw-gap-2">
                <span className="tw-text-sm tw-font-semibold tw-text-slate-900 dark:tw-text-white">{engine}</span>
                <StatusPill status={check.status} />
            </div>
            <p className="tw-text-sm tw-text-slate-600 dark:tw-text-slate-300">“{check.answer}”</p>
            {check.issue && (
                <p className="tw-text-sm tw-text-orange-700 dark:tw-text-orange-300">
                    <span className="tw-font-semibold">What’s wrong:</span> {check.issue}
                </p>
            )}
        </div>
    )
}

function SideStat({ label, value, note }: { label: string; value: number; note: string }) {
    return (
        <div className="tw-px-8 tw-py-6 tw-flex tw-flex-1 tw-flex-col tw-gap-4">
            <p className="tw-text-slate-600 dark:tw-text-slate-400 tw-font-semibold tw-text-base">{label}</p>

            <div className="tw-bg-white dark:tw-bg-slate-900 tw-border-slate-200 dark:tw-border-slate-800 tw-border tw-rounded-lg tw-flex tw-flex-col tw-basis-[105px] tw-justify-end">
                <div className="tw-pb-3 tw-px-4 tw-flex tw-justify-between tw-items-end tw-gap-3">
                    <p className="tw-font-bold tw-text-5xl tw-text-cyan-400">{value}</p>
                    <p className="tw-text-xs tw-font-semibold tw-text-right tw-text-slate-600 dark:tw-text-slate-400">{note}</p>
                </div>
            </div>
        </div>
    )
}

// Prototype: same layout as the other pages' first card (raised primary stat on the left, smaller stats on the right)
function Summary() {
    const all = Object.values(aiReportChecks).flat()
    const count = (status: AiCheckStatus) => all.filter((check) => check.status === status).length
    const mentioned = all.length - count('missing')

    return (
        <Card.Container className="tw-mt-9 !tw-bg-transparent">
            <div className="tw-flex tw-flex-col xl:tw-flex-row">
                <MainStats
                    title="Knew Your Business"
                    value={`${mentioned}`}
                    texts={[{ value: `of ${all.length} checks` }, { value: `${Math.round((mentioned / all.length) * 100)}% mentioned you` }]}
                    indicatorType="up"
                    className="xl:tw-basis-[526px]"
                />

                <div className="tw-flex-1 tw-grid tw-grid-cols-1 lg:tw-grid-cols-3 tw-divide-y lg:tw-divide-y-0 lg:tw-divide-x tw-divide-primary-light dark:tw-divide-primary-dark bg-gradient lg:tw-rounded-tr-lg">
                    <SideStat label="Info Correct" value={count('correct')} note="details right" />
                    <SideStat label="Needs Fixing" value={count('incorrect')} note="something wrong" />
                    <SideStat label="Not Mentioned" value={count('missing')} note="left you out" />
                </div>
            </div>

            <Card.Footer className="tw-flex tw-flex-wrap tw-gap-x-8 tw-gap-y-2 tw-text-sm">
                {aiEngines.map((engine, index) => {
                    const checks = Object.values(aiReportChecks).map((row) => row[index])
                    const correct = checks.filter((check) => check.status === 'correct').length

                    return (
                        <span key={engine} className="tw-text-slate-700 dark:tw-text-slate-300">
                            <span className="tw-font-semibold">{engine}:</span> {correct} of {checks.length} correct
                        </span>
                    )
                })}
            </Card.Footer>
        </Card.Container>
    )
}

/** Splits a question into plain text and filled-in values, so the values can be highlighted. */
function fillQuestion(template: string) {
    return template.split(/(\{\w+\})/).map((part, index) => {
        const key = part.match(/^\{(\w+)\}$/)?.[1] as keyof typeof aiReportValues | undefined

        if (!key) {
            return <Fragment key={index}>{part}</Fragment>
        }

        return (
            <span key={index} className="tw-font-semibold tw-text-cyan-700 dark:tw-text-cyan-300">
                {aiReportValues[key] ?? part}
            </span>
        )
    })
}

type QuestionRow = {
    question: string
    note?: ReactNode
}

function QuestionList({ rows, startAt = 1 }: { rows: QuestionRow[]; startAt?: number }) {
    return (
        <Card.Container>
            <ol className="tw-divide-y tw-divide-slate-200 dark:tw-divide-slate-800">
                {rows.map((row, index) => (
                    <li key={row.question} className="tw-flex tw-gap-6 tw-items-start tw-p-8">
                        <span className="tw-shrink-0 tw-w-8 tw-h-8 tw-rounded-full tw-bg-cyan-100 tw-text-cyan-800 dark:tw-bg-slate-800 dark:tw-text-cyan-300 tw-flex tw-items-center tw-justify-center tw-font-semibold">
                            {startAt + index}
                        </span>
                        <div className="tw-space-y-2 tw-flex-1">
                            <p className="tw-text-xl tw-text-slate-900 dark:tw-text-white">{fillQuestion(row.question)}</p>
                            {row.note}
                            <div className="tw-grid tw-grid-cols-1 md:tw-grid-cols-3 tw-gap-3 tw-pt-2">
                                {aiEngines.map((engine, engineIndex) => (
                                    <CheckCell key={engine} engine={engine} check={aiReportChecks[startAt + index][engineIndex]} />
                                ))}
                            </div>
                        </div>
                    </li>
                ))}
            </ol>
        </Card.Container>
    )
}

function Page() {
    const standard = aiReportStandardQuestions.map((question) => ({ question }))
    const rotating = aiReportRotatingQuestions.map(({ question, basis }) => ({
        question,
        note: (
            <p className="tw-inline-flex tw-items-center tw-gap-2 tw-text-sm tw-text-slate-600 dark:tw-text-slate-300">
                <i className="fa-solid fa-pen-to-square tw-text-orange-500"></i>
                Based on: {basis}
            </p>
        ),
    }))

    return (
        <div className="tw-space-y-16">
            <Section.Container title={`AI Visibility: ${aiReportMonth}`}>
                <p className="tw-mb-4 tw-text-slate-600 dark:tw-text-slate-300">
                    We asked ChatGPT, Gemini and Google AI Mode 12 questions about your business and checked whether they know you and have your information right.
                </p>
                <Summary />
            </Section.Container>

            <Section.Container title="Every Month">
                <p className="tw-mb-4 tw-text-slate-600 dark:tw-text-slate-300">The same questions each month, so you can compare month to month.</p>
                <QuestionList rows={standard} />
            </Section.Container>

            <Section.Container title={`This Month: ${aiReportMonth}`}>
                <p className="tw-mb-4 tw-text-slate-600 dark:tw-text-slate-300">New questions each month, based on the work done for your business.</p>
                <QuestionList rows={rotating} startAt={standard.length + 1} />
            </Section.Container>
        </div>
    )
}

export default withRootProvider(Page)
