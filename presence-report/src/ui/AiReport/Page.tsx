// Prototype: AI Report home page, built from the AI Answers report API (via /api/ai-report, see src/pages/api/ai-report.ts)
import { Fragment, useState, type ReactNode } from 'react'
import { flushSync } from 'react-dom'
import { useQuery } from '@tanstack/react-query'
import Section from '@/components/Section'
import Card from '@/components/Card'
import MainStats from '@/components/MainStats'
import SelectDateRange from '@/components/SelectDateRange'
import ActivityLog, { getActivity, getMonthActivity } from './ActivityLog'
import CampaignAnalyticsBanner from './CampaignAnalyticsBanner'
import JumpButton from './JumpButton'
import ScreenshotModal from './ScreenshotModal'
import WorkSection from './WorkSection'
import WinsOverTime, { PERIODS } from './WinsOverTime'
import QuestionsHeader, { type ServiceFilter } from './QuestionsHeader'
import { dateRangeEntities } from '@/components/SelectDateRange/constants'
import { filterMonths, getMonthlyWins, getQuestionsForMonth, type MonthlyWins } from '@/helpers/aiReport/monthlyWins'
import FooterItem from '@/ui/Home/components/BusinessManagementCard/FooterItem'
import GlobalLoadingIndicatorProvider from '@/providers/GlobalLoadingIndicatorProvider'
import { withRootProvider } from '@/providers/RootProvider'
import clsx from 'clsx'
import { aiEngineNames, type AiAnswer, type AiEngineKey, type AiQuestion, type AiReport, type AiReportNotReady, type AiWin } from '@/types/aiReport'
import { getAiAskedOn, getAiCheckedOn, getAiDisplayName, getAiMonth, getAiTown, getResultLabel, getWinPosition } from '@/helpers/aiReport/display'

/* ------------------------------------------------------------------------------------------------
 * Text helpers
 * ---------------------------------------------------------------------------------------------- */

const escapeRegExp = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

/** Wraps every case-insensitive match of the given terms, so they can be styled. */
function highlight(text: string, terms: string[], render: (match: string, index: number) => ReactNode) {
    const usable = terms.filter(Boolean)

    if (!usable.length) {
        return text
    }

    const pattern = new RegExp(`(${usable.map(escapeRegExp).join('|')})`, 'gi')

    return text.split(pattern).map((part, index) => (index % 2 === 1 ? render(part, index) : <Fragment key={index}>{part}</Fragment>))
}

// Prototype: the results worth spotting in the intro. The story is free text from the API, so these match the way it phrases things.
const STORY_HIGHLIGHTS = new RegExp(
    `(${[
        'Google AI Mode|ChatGPT|Gemini',
        'first for .+?(?= in [A-Z])',
        'names you for .+?(?= in [A-Z])',
        '(?:[Ll]eads|[Cc]alls|[Aa]ppointments) were \\d+',
        'rose from \\d+ to \\d+',
        '\\b\\d+ (?:leads?|calls?|appointments?|steps?)\\b',
        '(?:business details|phone number and hours) right',
        'in business since \\d{4}',
        'bonded and insured',
    ].join('|')})`
)

function StoryText({ text }: { text: string }) {
    return (
        <>
            {text.split(STORY_HIGHLIGHTS).map((part, index) =>
                index % 2 === 1 ? (
                    <span key={index} className="tw-font-semibold tw-text-orange-600 dark:tw-text-orange-400">
                        {part}
                    </span>
                ) : (
                    <Fragment key={index}>{part}</Fragment>
                )
            )}
        </>
    )
}

/* ------------------------------------------------------------------------------------------------
 * Answer status, for the question list
 * ---------------------------------------------------------------------------------------------- */

type Tone = 'good' | 'partial' | 'none'

const TONES: Record<Tone, { icon: string; pill: string }> = {
    good: { icon: 'fa-circle-check', pill: 'tw-bg-emerald-50 tw-text-emerald-700 dark:tw-bg-emerald-950 dark:tw-text-emerald-300' },
    partial: { icon: 'fa-circle-half-stroke', pill: 'tw-bg-orange-50 tw-text-orange-700 dark:tw-bg-orange-950 dark:tw-text-orange-300' },
    none: { icon: 'fa-circle-minus', pill: 'tw-bg-slate-100 tw-text-slate-600 dark:tw-bg-slate-800 dark:tw-text-slate-300' },
}

const TONE_ICON_COLOR: Record<Tone, string> = {
    good: 'tw-text-emerald-600 dark:tw-text-emerald-400',
    partial: 'tw-text-[#F7A643]', // HSB 33° 73% 97%
    none: 'tw-text-slate-400',
}

// Iteration E: brighter status icons for the navy card
const TONE_ICON_COLOR_ON_DARK: Record<Tone, string> = {
    good: 'tw-text-emerald-400',
    partial: 'tw-text-orange-400',
    none: 'tw-text-slate-400',
}

function describeAnswer(question: AiQuestion, answer: AiAnswer): { tone: Tone; label: string; text: string } {
    if (!answer.answered) {
        return { tone: 'none', label: 'No answer', text: 'This AI didn’t answer the question.' }
    }

    if (question.group === 'knew_you') {
        if (answer.win) return { tone: 'good', label: 'Knew you', text: 'Had your details right.' }
        if (answer.named) return { tone: 'partial', label: 'Partly right', text: 'Knew you, but missed some details.' }
        return { tone: 'none', label: 'Didn’t know you', text: 'Didn’t have your details.' }
    }

    if (answer.win) {
        return { tone: 'good', label: 'Recommended you', text: 'Mentioned' }
    }

    if (answer.named) return { tone: 'partial', label: 'Not recommended', text: 'Mentioned you, but didn’t recommend you.' }
    return { tone: 'none', label: 'Not mentioned', text: 'Recommended other businesses.' }
}

function StatusPill({ tone, label }: { tone: Tone; label: string }) {
    const { icon, pill } = TONES[tone]

    return (
        <span className={clsx('tw-inline-flex tw-items-center tw-gap-1.5 tw-rounded-full tw-px-2.5 tw-py-0.5 tw-text-xs tw-font-semibold', pill)}>
            <i className={clsx('fa-solid', icon)}></i>
            {label}
        </span>
    )
}

type SeeAnswerLinkProps = { picture: string | null; engine: AiEngineKey; question: string; className?: string; label?: ReactNode }

/** Prototype: opens the screenshot over the report. Still a real link, so Cmd+click opens it in a new tab. */
function SeeAnswerLink({ picture, engine, question, className, label = 'See the real answer' }: SeeAnswerLinkProps) {
    const [isOpen, setIsOpen] = useState(false)

    if (!picture) {
        return null
    }

    return (
        <>
            <a
                href={picture}
                onClick={(event) => {
                    if (event.metaKey || event.ctrlKey || event.shiftKey) return
                    event.preventDefault()
                    setIsOpen(true)
                }}
                aria-haspopup="dialog"
                target="_blank"
                rel="noreferrer"
                className={clsx(
                    'tw-inline-flex tw-items-center tw-gap-1.5 tw-text-sm tw-font-semibold tw-text-cyan-700 dark:tw-text-cyan-300 hover:tw-underline',
                    className
                )}
            >
                {label}
                <i className="fa-solid fa-image tw-text-xs"></i>
            </a>
            <ScreenshotModal isOpen={isOpen} onClose={() => setIsOpen(false)} picture={picture} engine={aiEngineNames[engine]} question={question} />
        </>
    )
}

function CheckCell({ question, answer }: { question: AiQuestion; answer: AiAnswer }) {
    const { tone, label, text } = describeAnswer(question, answer)

    return (
        <div className="tw-flex tw-flex-col tw-gap-2 tw-rounded-inner tw-border tw-border-slate-200 dark:tw-border-slate-800 tw-p-4">
            <div className="tw-flex tw-items-center tw-justify-between tw-gap-2">
                <span className="tw-text-sm tw-font-semibold tw-text-slate-900 dark:tw-text-white">{aiEngineNames[answer.engine]}</span>
                <StatusPill tone={tone} label={label} />
            </div>
            <p className="tw-text-sm tw-text-slate-600 dark:tw-text-slate-300">{text}</p>
            <SeeAnswerLink picture={answer.picture} engine={answer.engine} question={question.text} className="tw-mt-auto" />
        </div>
    )
}

/* ------------------------------------------------------------------------------------------------
 * By the Numbers
 * ---------------------------------------------------------------------------------------------- */

function SideStat({ label, value, note }: { label: string; value: number; note: string }) {
    return (
        <div className="tw-px-8 tw-py-6 tw-flex tw-flex-1 tw-flex-col tw-gap-4">
            <p className="tw-text-slate-600 dark:tw-text-slate-300 tw-font-semibold tw-text-base">{label}</p>

            <div className="tw-bg-white dark:tw-bg-slate-900 tw-border-slate-200 dark:tw-border-slate-800 tw-border tw-rounded-inner tw-flex tw-flex-col tw-basis-[105px] tw-justify-end">
                <div className="tw-pb-3 tw-px-4 tw-flex tw-justify-between tw-items-end tw-gap-3">
                    <p className="tw-font-bold tw-text-5xl tw-text-cyan-400">{value}</p>
                    <p className="tw-text-xs tw-font-semibold tw-text-right tw-text-slate-600 dark:tw-text-slate-300">{note}</p>
                </div>
            </div>
        </div>
    )
}

// Prototype: same layout as the other pages' first card. Right side: wins per AI. Footer: same layout as Campaign Analytics' Site Interactions
function Summary({ report }: { report: AiReport }) {
    const { knewYou, recommended, byEngine } = report.totals
    const wins = knewYou.wins + recommended.wins
    const asked = knewYou.asked + recommended.asked

    return (
        <Card.Container className="tw-mt-9 !tw-bg-transparent">
            <div className="tw-flex tw-flex-col xl:tw-flex-row">
                <MainStats
                    title="Your AI Wins"
                    value={`${wins}`}
                    texts={[{ value: `of ${asked} answers` }, { value: `${Math.round((wins / asked) * 100)}% went your way` }]}
                    indicatorType="up"
                    className="xl:tw-basis-[526px]"
                />

                <div className="tw-flex-1 tw-grid tw-grid-cols-1 lg:tw-grid-cols-3 tw-divide-y lg:tw-divide-y-0 lg:tw-divide-x tw-divide-primary-light dark:tw-divide-primary-dark bg-gradient lg:tw-rounded-tr-lg">
                    {report.run.engines.map((engine) => {
                        const score = byEngine[engine]

                        return <SideStat key={engine} label={aiEngineNames[engine]} value={score?.wins ?? 0} note={`of ${score?.asked ?? 0} answers`} />
                    })}
                </div>
            </div>

            <Card.Footer className="!tw-p-0">
                {/* Prototype: Site Interactions items, with the title as the first of 4 even columns */}
                <div className="tw-px-6 tw-py-6 md:tw-py-4 tw-grid tw-grid-cols-1 xl:tw-grid-cols-4 xl:tw-items-center tw-gap-x-6 tw-gap-y-3">
                    <p className="tw-shrink-0 tw-font-semibold tw-text-base tw-text-slate-600 dark:tw-text-slate-300">Answer Breakdown</p>
                    <div className="tw-contents">
                        <FooterItem label={`Knew You (of ${knewYou.asked})`} value={knewYou.wins} icon="fa-id-card" />
                        <FooterItem label={`Recommended You (of ${recommended.asked})`} value={recommended.wins} icon="fa-thumbs-up" />
                        <FooterItem label="Answers Checked" value={asked} icon="fa-magnifying-glass" />
                    </div>
                </div>
            </Card.Footer>
        </Card.Container>
    )
}

/* ------------------------------------------------------------------------------------------------
 * Top story and the answer card beside it
 * ---------------------------------------------------------------------------------------------- */

/** Best recommendation (lowest position, Gemini on a tie), else a knew-you win. Per the API guide's hero pick. */
function pickHeroWin(wins: AiWin[]) {
    const recommended = wins
        .filter((win) => win.group === 'recommended')
        .map((win) => ({ win, position: getWinPosition(win.result) ?? 99 }))
        .sort((a, b) => a.position - b.position || Number(b.win.engine === 'gemini') - Number(a.win.engine === 'gemini'))

    if (recommended.length) {
        return recommended[0].win
    }

    const knewYou = wins.filter((win) => win.group === 'knew_you')

    return knewYou.find((win) => win.engine === 'gemini') ?? knewYou[0] ?? null
}

function getHeadline(report: AiReport) {
    const { knewYou, recommended } = report.totals

    if (recommended.wins > 0 && knewYou.wins > 0) return 'AI knows your business, and it recommends you.'
    if (recommended.wins > 0) return 'AI is recommending you.'
    if (knewYou.wins > 0) return 'AI knows your business. Next, we get it recommending you.'
    return 'AI is still learning about you.'
}

/** Prototype: our own styled version of an AI answer, with a link out to the real screenshot. */
function AnswerShot({ report, win }: { report: AiReport; win: AiWin }) {
    const name = getAiDisplayName(report)
    const engine = aiEngineNames[win.engine]

    return (
        <figure className="tw-w-full tw-max-w-md tw-mx-auto">
            <div className="tw-rounded-2xl tw-bg-white dark:tw-bg-slate-900 tw-shadow-xl tw-ring-1 tw-ring-slate-200 dark:tw-ring-slate-800 tw-overflow-hidden">
                <div className="tw-flex tw-items-center tw-gap-2 tw-px-5 tw-py-3 tw-border-b tw-border-slate-100 dark:tw-border-slate-800">
                    <i className="fa-solid fa-sparkles tw-text-blue-500"></i>
                    <span className="tw-font-semibold tw-text-slate-800 dark:tw-text-white">{engine}</span>
                </div>

                <div className="tw-space-y-5 tw-p-5 tw-text-[15px] tw-leading-relaxed">
                    <p className="tw-ml-auto tw-w-fit tw-max-w-[85%] tw-rounded-2xl tw-rounded-tr-sm tw-bg-slate-100 dark:tw-bg-slate-800 tw-px-4 tw-py-2.5 tw-text-slate-800 dark:tw-text-slate-100">
                        {win.question}
                    </p>

                    <div className="tw-flex tw-gap-3">
                        <i className="fa-solid fa-sparkles tw-mt-1 tw-text-blue-500"></i>
                        <div className="tw-flex-1 tw-space-y-3 tw-text-slate-700 dark:tw-text-slate-200">
                            <p>
                                <mark className="tw-rounded tw-bg-cyan-100 dark:tw-bg-cyan-900 tw-px-1 tw-font-semibold tw-text-slate-900 dark:tw-text-white">
                                    {name}
                                </mark>
                            </p>
                            <p className="tw-flex tw-items-center tw-gap-2 tw-font-semibold tw-text-cyan-700 dark:tw-text-cyan-300">
                                <i className="fa-solid fa-circle-check"></i>
                                {getResultLabel(win.result)}
                            </p>
                            {/* Prototype: stand-in lines until the API sends "What it said about you" */}
                            <div aria-hidden className="tw-space-y-2 tw-pt-1">
                                <div className="tw-h-2.5 tw-w-full tw-rounded-full tw-bg-slate-100 dark:tw-bg-slate-800"></div>
                                <div className="tw-h-2.5 tw-w-11/12 tw-rounded-full tw-bg-slate-100 dark:tw-bg-slate-800"></div>
                                <div className="tw-h-2.5 tw-w-2/3 tw-rounded-full tw-bg-slate-100 dark:tw-bg-slate-800"></div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="tw-border-t tw-border-slate-100 dark:tw-border-slate-800 tw-px-5 tw-py-3">
                    <SeeAnswerLink picture={win.picture} engine={win.engine} question={win.question} />
                </div>
            </div>

            <figcaption className="tw-mt-4 tw-flex tw-items-center tw-gap-2 tw-text-sm tw-text-slate-600 dark:tw-text-slate-300">
                <i className="fa-solid fa-star tw-text-cyan-600"></i>
                Your best answer this month · {engine}, checked {getAiCheckedOn(report)}
            </figcaption>
        </figure>
    )
}

// Prototype: overview-style top section, told as a short story (no cards, so it doesn't compete with the stat cards below)
function Overview({ report, version }: { report: AiReport; version: PageVersion }) {
    // v2 has the activity log beside the story; the original page keeps the answer card
    const isFresh = version === 'fresh'
    const activity = getMonthActivity(report)
    const hasActivity = isFresh && activity.length > 0
    const hero = isFresh ? undefined : pickHeroWin(report.wins)
    const story = report.missing.includes('ava_month') ? null : report.story

    return (
        <div
            className={clsx(
                'tw-grid tw-grid-cols-1 tw-gap-12 tw-pt-4',
                // The text column narrows so the updates card still fits beside it on tablets; once there's room to spare, the card
                // is centered in the space left of the page
                isFresh ? 'tw-items-start' : 'tw-items-center',
                hero && 'xl:tw-grid-cols-[minmax(0,1fr)_420px] xl:tw-gap-16',
                hasActivity &&
                    'md:tw-grid-cols-[minmax(0,48rem)_minmax(320px,1fr)] md:tw-gap-8 lg:tw-grid-cols-[minmax(0,48rem)_minmax(360px,1fr)] lg:tw-gap-12 xl:tw-gap-0'
            )}
        >
            <article className="tw-max-w-3xl">
                <p className="tw-flex tw-items-center tw-gap-3 tw-text-sm tw-font-semibold tw-uppercase tw-tracking-wide tw-text-cyan-700 dark:tw-text-cyan-300">
                    Your AI Report · {getAiMonth(report)}
                    <span className="tw-font-normal tw-normal-case tw-tracking-normal tw-text-slate-500 dark:tw-text-slate-300">
                        Checked {getAiCheckedOn(report)}
                    </span>
                </p>

                <h2
                    className={clsx(
                        'tw-mt-4 tw-text-4xl tw-font-bold tw-leading-tight tw-text-slate-900 dark:tw-text-white',
                        hasActivity ? 'lg:tw-text-5xl' : 'md:tw-text-5xl'
                    )}
                >
                    {getHeadline(report)}
                </h2>

                <div
                    className={clsx(
                        'tw-mt-8 tw-space-y-6 tw-text-lg tw-font-light tw-leading-[1.8] tw-text-slate-600 dark:tw-text-slate-300',
                        hasActivity ? 'lg:tw-text-xl' : 'md:tw-text-xl'
                    )}
                >
                    {story ? (
                        story.boxes.map((box) => (
                            <p key={box.title}>
                                <span className="tw-font-semibold tw-text-slate-900 dark:tw-text-white">{box.title}.</span> <StoryText text={box.body} />
                            </p>
                        ))
                    ) : (
                        <p>Your summary for this month isn’t ready yet. Each question we asked, and how AI answered, is below.</p>
                    )}
                </div>

                <JumpButton href="#questions" className="tw-mt-8">
                    See each question we asked, and what AI said
                </JumpButton>
            </article>

            {hero && <AnswerShot report={report} win={hero} />}
            {hasActivity && <ActivityLog key={report.client.gpid} items={activity} month={getAiMonth(report)} />}
        </div>
    )
}

/* ------------------------------------------------------------------------------------------------
 * Question list
 * ---------------------------------------------------------------------------------------------- */

function QuestionText({ report, text, onDark = false }: { report: AiReport; text: string; onDark?: boolean }) {
    return (
        <>
            {highlight(text, [getAiDisplayName(report), getAiTown(report)], (match, index) => (
                <span key={index} className={clsx('tw-font-semibold', onDark ? 'tw-text-cyan-300' : 'tw-text-slate-900 dark:tw-text-white')}>
                    {match}
                </span>
            ))}
        </>
    )
}

const GROUP_NOTE: Record<AiQuestion['group'], { icon: string; text: string }> = {
    knew_you: { icon: 'fa-id-card', text: 'Checks whether AI has your details right' },
    recommended: { icon: 'fa-thumbs-up', text: 'Checks whether AI recommends you' },
}

/** Prototype: one AI's answer in our own style, shared by both question card layouts */
function AnswerBox({
    report,
    question,
    answer,
    linkInside = false,
    subtle = false,
}: {
    report: AiReport
    question: AiQuestion
    answer: AiAnswer
    /** Iteration E: "See the real answer" sits flush right on the result line instead of above the box */
    linkInside?: boolean
    /** Iteration F: same white as the card, with a lighter border */
    subtle?: boolean
}) {
    const status = describeAnswer(question, answer)
    const result = report.wins.find((win) => win.answerId === answer.answerId)?.result

    // Prototype: "What it said about you" is copied from the screenshots until the API sends it; stand-in lines otherwise
    return (
        <div
            className={clsx(
                'tw-flex tw-gap-3 tw-rounded-inner tw-p-5',
                'tw-border tw-bg-white dark:tw-bg-slate-900',
                subtle ? 'tw-border-slate-100 dark:tw-border-slate-800' : 'tw-border-slate-200 dark:tw-border-slate-800'
            )}
        >
            <div className={'tw-flex-1 tw-space-y-3 tw-text-slate-700 dark:tw-text-slate-200'}>
                <p
                    className={clsx(
                        'tw-flex tw-items-center tw-gap-2 tw-font-semibold',
                        status.tone === 'good' ? 'tw-text-emerald-400' : status.tone === 'partial' ? 'tw-text-[#F7A643]' : 'tw-text-slate-500'
                    )}
                >
                    <i className={clsx('fa-solid', TONES[status.tone].icon)}></i>
                    {result ? getResultLabel(result) : status.text}
                    {linkInside && (
                        <SeeAnswerLink picture={answer.picture} engine={answer.engine} question={question.text} className={'tw-ml-auto tw-font-semibold'} />
                    )}
                </p>
                {(answer.said || answer.answered) && (
                    <div className="tw-space-y-1.5 tw-border-t tw-pt-3 tw-border-slate-100 dark:tw-border-slate-800">
                        <p className="tw-text-xs tw-font-semibold tw-uppercase tw-tracking-wide tw-text-slate-400 dark:tw-text-slate-300">
                            What it said about you
                        </p>
                        {answer.said ? (
                            <blockquote className="tw-font-light tw-leading-[1.8] tw-text-slate-600 dark:tw-text-slate-300">“{answer.said}”</blockquote>
                        ) : (
                            // Each row is one line of the quote's text (1.8 line height), with the bar centered where the words would be
                            <div aria-hidden>
                                {['tw-w-full', 'tw-w-11/12', 'tw-w-2/3'].map((width) => (
                                    <div key={width} className="tw-flex tw-h-[1.8em] tw-items-center">
                                        <div className={clsx('tw-h-3 tw-rounded-full tw-bg-slate-100 dark:tw-bg-slate-800', width)}></div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    )
}

/**
 * Prototype: one question as a 1:2 card, like Campaign Analytics' Marketing Campaigns card but full width.
 * Left: the question and a tab per AI with its status. Right: that AI's answer (the real screenshot) and a link out.
 */
function QuestionTabsCard({ report, question }: { report: AiReport; question: AiQuestion }) {
    const [selected, setSelected] = useState(0)
    const answer = question.answers[selected]
    const engine = aiEngineNames[answer.engine]

    return (
        <Card.Container className="tw-overflow-hidden">
            <div className="md:tw-grid md:tw-grid-cols-3 tw-divide-y md:tw-divide-y-0 md:tw-divide-x tw-divide-slate-200 dark:tw-divide-slate-800">
                <div className="tw-p-6 tw-flex tw-flex-col tw-gap-6">
                    <div className="tw-space-y-3">
                        <p className="tw-text-xl tw-text-slate-600 dark:tw-text-slate-300">
                            <QuestionText report={report} text={question.text} />
                        </p>
                    </div>

                    <div role="tablist" aria-label="AI answers" aria-orientation="vertical" className="tw-flex tw-flex-col tw-gap-2">
                        {question.answers.map((item, index) => {
                            const isSelected = index === selected
                            const itemStatus = describeAnswer(question, item)

                            return (
                                <button
                                    key={item.answerId}
                                    type="button"
                                    role="tab"
                                    aria-selected={isSelected}
                                    onClick={() => setSelected(index)}
                                    className={clsx(
                                        'tw-flex tw-items-center tw-justify-between tw-gap-3 tw-rounded-inner tw-border tw-px-4 tw-py-3 tw-text-left tw-transition-colors',
                                        isSelected
                                            ? 'tw-border-cyan-400 tw-bg-cyan-50 dark:tw-bg-slate-800'
                                            : 'tw-border-slate-200 dark:tw-border-slate-800 hover:tw-bg-slate-50 dark:hover:tw-bg-slate-800'
                                    )}
                                >
                                    <span className="tw-font-semibold tw-text-slate-900 dark:tw-text-white">{aiEngineNames[item.engine]}</span>
                                    <StatusPill tone={itemStatus.tone} label={itemStatus.label} />
                                </button>
                            )
                        })}
                    </div>
                </div>

                <Card.Body variant="secondary" className="tw-col-span-2 tw-py-6 tw-flex tw-flex-col tw-gap-4" role="tabpanel">
                    <div className="tw-flex tw-flex-wrap tw-items-center tw-justify-between tw-gap-3">
                        <p className="tw-flex tw-items-center tw-gap-2 tw-text-slate-600 dark:tw-text-slate-300 tw-font-semibold tw-text-base">
                            <i className="fa-solid fa-sparkles tw-text-blue-500"></i>
                            {engine}’s answer
                        </p>
                        <SeeAnswerLink picture={answer.picture} engine={answer.engine} question={question.text} />
                    </div>

                    <AnswerBox report={report} question={question} answer={answer} />
                </Card.Body>
            </div>
        </Card.Container>
    )
}

/**
 * Prototype: iteration B of the question card. The question on the left, a horizontal tab per AI on the right,
 * and the selected AI's answer full width underneath.
 */
function QuestionTopTabsCard({
    report,
    question,
    number,
    tabsBelow: tabsBelowProp = false,
    numbered = false,
    flat = false,
}: {
    report: AiReport
    question: AiQuestion
    number: number
    /** Iteration C: tabs under the question instead of to its right, and no "Checks whether…" note */
    tabsBelow?: boolean
    /** Iteration E: iteration C, but with the list's numbered circle in a left gutter */
    numbered?: boolean
    /** Iteration F: question 5's flat layout on a white card; the answer box is white too, with a light border */
    flat?: boolean
}) {
    const tabsBelow = tabsBelowProp || numbered || flat
    // Question 5 (numbered) is the navy card; both it and iteration F are one flat card with no split
    const dark = numbered
    const isFlat = numbered || flat
    const [selected, setSelected] = useState(0)
    const answer = question.answers[selected]
    const engine = aiEngineNames[answer.engine]

    return (
        <Card.Container className={clsx('tw-overflow-hidden', numbered && '!tw-bg-slate-950')}>
            <div className={clsx('tw-p-6', numbered && 'tw-flex tw-gap-6')}>
                {numbered && <NumberCircle number={number} className="!tw-bg-cyan-50 dark:!tw-bg-slate-900" />}
                <div className={clsx('tw-flex tw-flex-1 tw-flex-col tw-gap-6', !tabsBelow && 'lg:tw-flex-row lg:tw-items-end lg:tw-justify-between')}>
                    <div className="tw-space-y-3">
                        <p className={clsx('tw-text-xl', dark ? 'tw-text-white' : 'tw-text-slate-600 dark:tw-text-slate-300')}>
                            <QuestionText report={report} text={question.text} onDark={dark} />
                        </p>
                        {!tabsBelow && (
                            <p className="tw-inline-flex tw-items-center tw-gap-2 tw-text-sm tw-text-slate-500 dark:tw-text-slate-300">
                                <i className={clsx('fa-solid', GROUP_NOTE[question.group].icon)}></i>
                                {GROUP_NOTE[question.group].text}
                            </p>
                        )}
                    </div>

                    <div role="tablist" aria-label="AI answers" className="tw-flex tw-flex-wrap tw-gap-2 lg:tw-shrink-0">
                        {question.answers.map((item, index) => {
                            const isSelected = index === selected
                            const itemStatus = describeAnswer(question, item)

                            return (
                                <button
                                    key={item.answerId}
                                    type="button"
                                    role="tab"
                                    aria-selected={isSelected}
                                    onClick={() => setSelected(index)}
                                    title={tabsBelow ? itemStatus.label : undefined}
                                    className={clsx(
                                        'tw-flex tw-rounded-inner tw-px-4 tw-text-left tw-transition-colors',
                                        // Iteration C: no border; the selected tab shows by its fill alone
                                        tabsBelow
                                            ? 'tw-items-center tw-gap-2 tw-py-2 tw-text-sm !tw-border-0'
                                            : 'tw-flex-col tw-items-start tw-gap-1.5 tw-py-2.5 tw-border',
                                        isSelected
                                            ? 'tw-border-cyan-400 tw-bg-cyan-50 dark:tw-bg-slate-800'
                                            : numbered
                                              ? 'hover:tw-bg-slate-800'
                                              : 'tw-border-slate-200 dark:tw-border-slate-800 hover:tw-bg-slate-50 dark:hover:tw-bg-slate-800'
                                    )}
                                >
                                    {tabsBelow ? (
                                        <>
                                            {/* Iteration C: just the status icon before the AI name; the label stays for screen readers and on hover */}
                                            <i
                                                aria-hidden
                                                className={clsx(
                                                    'fa-solid',
                                                    TONES[itemStatus.tone].icon,
                                                    numbered && !isSelected ? TONE_ICON_COLOR_ON_DARK[itemStatus.tone] : TONE_ICON_COLOR[itemStatus.tone]
                                                )}
                                            ></i>
                                            <span
                                                className={clsx(
                                                    'tw-font-semibold',
                                                    numbered && !isSelected ? 'tw-text-white' : 'tw-text-slate-900 dark:tw-text-white'
                                                )}
                                            >
                                                {aiEngineNames[item.engine]}
                                            </span>
                                            <span className="tw-sr-only">{itemStatus.label}</span>
                                        </>
                                    ) : (
                                        <>
                                            <span className="tw-font-semibold tw-text-slate-900 dark:tw-text-white">{aiEngineNames[item.engine]}</span>
                                            <StatusPill tone={itemStatus.tone} label={itemStatus.label} />
                                        </>
                                    )}
                                </button>
                            )
                        })}
                    </div>
                </div>
            </div>

            <Card.Body
                variant="secondary"
                className={clsx(
                    'tw-py-6 tw-flex tw-flex-col tw-gap-4',
                    // Iteration E: one flat card — no divider and no panel fill, so the question, tabs and answer all
                    // sit on the same colour. No "X's answer" header either (the selected tab already says which AI).
                    // The left gutter keeps the answer lined up under the question. (per David 2026-12-21)
                    // Flat cards: same 24px side padding as the question so the answer box lines up with it on both sides
                    isFlat ? '!tw-bg-transparent !tw-pt-0 !tw-pr-6' : 'tw-border-t tw-border-slate-200 dark:tw-border-slate-800',
                    numbered ? 'md:!tw-pl-20' : flat && '!tw-pl-6'
                )}
                role="tabpanel"
            >
                {!isFlat && (
                    <div className="tw-flex tw-flex-wrap tw-items-center tw-justify-between tw-gap-3">
                        <p className="tw-flex tw-items-center tw-gap-2 tw-text-slate-600 dark:tw-text-slate-300 tw-font-semibold tw-text-base">
                            <i className="fa-solid fa-sparkles tw-text-blue-500"></i>
                            {engine}’s answer
                        </p>
                        <SeeAnswerLink picture={answer.picture} engine={answer.engine} question={question.text} />
                    </div>
                )}
                <AnswerBox report={report} question={question} answer={answer} linkInside={isFlat} subtle={flat} />
            </Card.Body>
        </Card.Container>
    )
}

/**
 * Prototype: iteration D of the question card. Styled like question 3 (question on top, no note),
 * but all three answers side by side instead of behind tabs.
 */
function QuestionColumnsCard({ report, question }: { report: AiReport; question: AiQuestion }) {
    return (
        <Card.Container className="tw-overflow-hidden">
            <div className="tw-p-6 tw-space-y-3">
                <p className="tw-text-xl tw-text-slate-600 dark:tw-text-slate-300">
                    <QuestionText report={report} text={question.text} />
                </p>
            </div>

            <Card.Body variant="secondary" className="tw-py-6 tw-grid tw-gap-6 md:tw-grid-cols-3 tw-border-t tw-border-slate-200 dark:tw-border-slate-800">
                {question.answers.map((answer) => {
                    const status = describeAnswer(question, answer)

                    return (
                        <div key={answer.answerId} className="tw-flex tw-flex-col tw-gap-4">
                            <div className="tw-flex tw-flex-wrap tw-items-center tw-justify-between tw-gap-3">
                                <p className="tw-flex tw-items-center tw-gap-2 tw-text-slate-600 dark:tw-text-slate-300 tw-font-semibold tw-text-base">
                                    <i aria-hidden title={status.label} className={clsx('fa-solid', TONES[status.tone].icon, TONE_ICON_COLOR[status.tone])}></i>
                                    <span className="tw-sr-only">{status.label}: </span>
                                    {aiEngineNames[answer.engine]}
                                </p>
                                <SeeAnswerLink picture={answer.picture} engine={answer.engine} question={question.text} />
                            </div>
                            <AnswerBox report={report} question={question} answer={answer} />
                        </div>
                    )
                })}
            </Card.Body>
        </Card.Container>
    )
}

/** Prototype: when the AIs were asked. All 30 answers come from one run, so one stamp per section */
function AskedOn({ report }: { report: AiReport }) {
    return (
        <span className="tw-inline-flex tw-items-center tw-gap-1.5">
            <i className="fa-regular fa-calendar"></i>
            Asked {getAiAskedOn(report)}
        </span>
    )
}

function NumberCircle({ number, className }: { number: number; className?: string }) {
    return (
        <span
            className={clsx(
                'tw-shrink-0 tw-w-8 tw-h-8 tw-rounded-full tw-bg-cyan-100 tw-text-cyan-800 dark:tw-bg-slate-800 dark:tw-text-cyan-300 tw-flex tw-items-center tw-justify-center tw-font-semibold',
                className
            )}
        >
            {number}
        </span>
    )
}

const answersFor = (question: AiQuestion, service: ServiceFilter) => question.answers.filter((answer) => service === 'all' || answer.engine === service)

function QuestionList({ report, questions }: { report: AiReport; questions: AiQuestion[] }) {
    return (
        <Card.Container>
            <ul className="tw-divide-y tw-divide-slate-200 dark:tw-divide-slate-800">
                {questions.map((question) => (
                    <li key={question.qid} className="tw-p-6">
                        <div className="tw-space-y-2">
                            <p className="tw-text-xl tw-text-slate-600 dark:tw-text-slate-300">
                                <QuestionText report={report} text={question.text} />
                            </p>
                            <p className="tw-inline-flex tw-items-center tw-gap-2 tw-text-sm tw-text-slate-500 dark:tw-text-slate-300">
                                <i className={clsx('fa-solid', GROUP_NOTE[question.group].icon)}></i>
                                {GROUP_NOTE[question.group].text}
                            </p>
                            <div className="tw-grid tw-grid-cols-1 md:tw-grid-cols-3 tw-gap-3 tw-pt-2">
                                {question.answers.map((answer) => (
                                    <CheckCell key={answer.answerId} question={question} answer={answer} />
                                ))}
                            </div>
                        </div>
                    </li>
                ))}
            </ul>
        </Card.Container>
    )
}

/** Prototype: v2 question card. The tabs live in the section header for now, so this just shows the answers picked there. */
function QuestionAnswersCard({ report, question, service }: { report: AiReport; question: AiQuestion; service: ServiceFilter }) {
    return (
        <Card.Container data-question className="tw-p-6 tw-gap-6">
            <p className="tw-text-xl tw-text-slate-600 dark:tw-text-slate-300">
                <QuestionText report={report} text={question.text} />
            </p>

            {service === 'all' ? (
                <div className="tw-grid tw-gap-6 lg:tw-grid-cols-3">
                    {question.answers.map((answer) => (
                        <div key={answer.answerId} className="tw-flex tw-flex-col tw-gap-3 [&>*:last-child]:tw-flex-1">
                            <div className="tw-flex tw-flex-wrap tw-items-center tw-justify-between tw-gap-3">
                                <p className="tw-font-semibold tw-text-slate-900 dark:tw-text-white">{aiEngineNames[answer.engine]}</p>
                                <SeeAnswerLink picture={answer.picture} engine={answer.engine} question={question.text} />
                            </div>
                            <AnswerBox report={report} question={question} answer={answer} subtle />
                        </div>
                    ))}
                </div>
            ) : (
                answersFor(question, service).map((answer) => (
                    <AnswerBox key={answer.answerId} report={report} question={question} answer={answer} linkInside subtle />
                ))
            )}
        </Card.Container>
    )
}

/** "13 of 15 mentioned you" */
const countWins = (questions: AiQuestion[]) => {
    const answers = questions.flatMap((question) => question.answers)
    return `${answers.filter((answer) => answer.win).length} of ${answers.length} mentioned you`
}

/** Prototype: "Does AI Recommend You?" as one table, a row per question and a column per AI. On phones each AI gets its own line, with just the link icon.
 * With several months, each one starts with its own heading row, which repeats the AI names so they stay in view on a long list. */
function RecommendTable({ report, months, showMonths }: { report: AiReport; months: { month: MonthlyWins; questions: AiQuestion[] }[]; showMonths: boolean }) {
    const { engines } = report.run

    return (
        <Card.Container data-recommend-table className="tw-overflow-hidden">
            <table className="tw-block md:tw-table tw-w-full md:tw-table-fixed tw-text-left">
                <thead
                    className={clsx(
                        'tw-hidden',
                        !showMonths && 'md:tw-table-header-group',
                        'tw-bg-slate-50 dark:tw-bg-slate-800 tw-text-sm tw-text-slate-600 dark:tw-text-slate-300'
                    )}
                >
                    <tr>
                        <th scope="col" className="tw-py-3 tw-pl-6 tw-pr-4 tw-font-semibold">
                            Question
                        </th>
                        {engines.map((engine) => (
                            <th key={engine} scope="col" className="tw-w-[19%] tw-px-4 tw-py-3 tw-font-semibold">
                                {aiEngineNames[engine]}
                            </th>
                        ))}
                    </tr>
                </thead>
                {months.map(({ month, questions }) => (
                    <tbody
                        key={month.key}
                        data-month={month.key}
                        className="tw-block md:tw-table-row-group tw-divide-y tw-divide-slate-100 dark:tw-divide-slate-800"
                    >
                        {showMonths && (
                            <tr className="tw-block md:tw-table-row tw-bg-slate-50 dark:tw-bg-slate-800 tw-text-sm tw-text-slate-600 dark:tw-text-slate-300">
                                <th scope="rowgroup" className="tw-block md:tw-table-cell tw-px-6 tw-py-3 md:tw-pr-4 tw-font-normal">
                                    <span className="tw-mr-3 tw-text-base tw-font-semibold tw-text-slate-900 dark:tw-text-white">{month.longLabel}</span>
                                    {countWins(questions)}
                                    {month.isSample && <span className="tw-ml-3 tw-text-xs tw-text-slate-500 dark:tw-text-slate-300">Sample</span>}
                                </th>
                                {engines.map((engine) => (
                                    <td key={engine} className="tw-hidden md:tw-table-cell tw-w-[19%] tw-px-4 tw-py-3 tw-font-semibold">
                                        {aiEngineNames[engine]}
                                    </td>
                                ))}
                            </tr>
                        )}
                        {questions.map((question) => (
                            <tr key={question.qid} data-question className="tw-block tw-space-y-2 tw-p-6 md:tw-table-row">
                                <th
                                    scope="row"
                                    className="tw-block md:tw-table-cell tw-pb-2 tw-font-normal tw-text-slate-600 dark:tw-text-slate-300 md:tw-py-4 md:tw-pl-6 md:tw-pr-4 md:tw-align-middle"
                                >
                                    <QuestionText report={report} text={question.text} />
                                </th>
                                {engines.map((engine) => {
                                    const answer = question.answers.find((item) => item.engine === engine)
                                    if (!answer) return <td key={engine}></td>

                                    const { tone, label } = describeAnswer(question, answer)
                                    const result = report.wins.find((win) => win.answerId === answer.answerId)?.result

                                    return (
                                        <td key={engine} className="tw-flex tw-items-center tw-gap-2 md:tw-table-cell md:tw-px-4 md:tw-py-4 md:tw-align-middle">
                                            <p className="tw-w-[88px] tw-shrink-0 tw-text-xs tw-text-slate-500 dark:tw-text-slate-300 md:tw-hidden">
                                                {aiEngineNames[engine]}
                                            </p>
                                            <p
                                                className={clsx(
                                                    'tw-flex tw-items-center tw-gap-1.5 md:tw-gap-2 tw-text-sm md:tw-text-base tw-font-semibold',
                                                    tone === 'good' ? 'tw-text-emerald-400' : tone === 'partial' ? 'tw-text-[#F7A643]' : 'tw-text-slate-500'
                                                )}
                                            >
                                                <i aria-hidden className={clsx('fa-solid', TONES[tone].icon)}></i>
                                                <span>{tone === 'good' ? (result ? getResultLabel(result) : 'Mentioned') : label}</span>
                                            </p>
                                            <SeeAnswerLink
                                                picture={answer.picture}
                                                engine={answer.engine}
                                                question={question.text}
                                                className="tw-ml-auto md:tw-ml-0 md:tw-mt-1 tw-shrink-0"
                                                label={
                                                    <span>
                                                        <span className="tw-sr-only md:tw-not-sr-only">
                                                            See <span className="md:tw-sr-only lg:tw-not-sr-only">the real </span>answer
                                                        </span>
                                                    </span>
                                                }
                                            />
                                        </td>
                                    )
                                })}
                            </tr>
                        ))}
                    </tbody>
                ))}
            </table>
        </Card.Container>
    )
}

/** Prototype: the card version of "Does AI Recommend You?" is hidden for now. Add ?recommend=cards to the address to see it. */
const showRecommendCards = () => typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('recommend') === 'cards'

/**
 * Prototype: v2's two question sections. One month and one AI service, shared by both sticky headers,
 * so the choice carries over as you scroll from one section to the next.
 */
function QuestionSections({ report }: { report: AiReport }) {
    const months = getMonthlyWins(report).reverse()
    const [monthKey, setMonthKey] = useState(months[0].key)
    const [service, setService] = useState<ServiceFilter>('all')
    // Only for "Does AI Recommend You?": a date tab lists every month in its range, and picking a month clears it
    const [range, setRange] = useState<string | null>(null)

    const month = months.find(({ key }) => key === monthKey) ?? months[0]
    const questions = getQuestionsForMonth(report, month)
    const standard = questions.filter((question) => question.kind !== 'open')
    const rotating = questions.filter((question) => question.kind === 'open')

    // Cards change height with the choice, so hold the question being read in place instead of letting the page jump
    const keepPlace = (section: HTMLElement | null, update: () => void) => {
        const header = section?.querySelector('[data-sticky-header]')
        const headerBottom = header?.getBoundingClientRect().bottom ?? 0
        const question = [...(section?.querySelectorAll('[data-question]') ?? [])].find((item) => item.getBoundingClientRect().bottom > headerBottom + 40)
        const before = question?.getBoundingClientRect().top ?? 0

        flushSync(update)

        if (question) {
            window.scrollBy(0, question.getBoundingClientRect().top - Math.max(before, headerBottom + 24))
        }
    }

    // The list changes length completely with a date tab, so start it from the top if it's been scrolled
    const showFromTop = (section: HTMLElement | null, update: () => void) => {
        flushSync(update)
        if (section && section.getBoundingClientRect().top < 0) section.scrollIntoView()
    }

    const headerProps = (sectionId: string) => ({
        months,
        month,
        onMonthChange: (key: string) => keepPlace(document.getElementById(sectionId), () => setMonthKey(key)),
        tabs: {
            label: 'AI service',
            items: [{ value: 'all', label: 'All' }, ...report.run.engines.map((engine) => ({ value: engine, label: aiEngineNames[engine] }))],
            selected: service,
            onSelect: (next: string) => keepPlace(document.getElementById(sectionId), () => setService(next as ServiceFilter)),
        },
    })

    const recommendSection = () => document.getElementById('recommend-questions')
    const recommendHeaderProps = showRecommendCards()
        ? headerProps('recommend-questions')
        : {
              months,
              month: range ? null : month,
              onMonthChange: (key: string) => {
                  const update = () => {
                      setMonthKey(key)
                      setRange(null)
                  }
                  return range ? showFromTop(recommendSection(), update) : keepPlace(recommendSection(), update)
              },
              tabs: {
                  label: 'Dates',
                  items: dateRangeEntities
                      .filter(({ value }) => PERIODS.includes(value))
                      .map(({ value, labelByDevice }) => ({ value, label: labelByDevice.desktop })),
                  selected: range,
                  onSelect: (next: string) => showFromTop(recommendSection(), () => setRange(next)),
              },
          }
    const recommendMonths = range ? filterMonths([...months].reverse(), range).reverse() : [month]

    return (
        <>
            <section id="questions" className="tw-scroll-mt-[52px] xl:tw-scroll-mt-[60px]">
                <QuestionsHeader
                    {...headerProps('questions')}
                    title="Does AI Know You?"
                    tooltip={{
                        title: 'Does AI Know You?',
                        content: [{ text: `The same ${standard.length} questions each month, so you can compare month to month.` }],
                    }}
                />
                <div className="tw-space-y-6">
                    {standard.map((question) => (
                        <QuestionAnswersCard key={question.qid} report={report} question={question} service={service} />
                    ))}
                </div>
            </section>

            {rotating.length > 0 && (
                <section id="recommend-questions" className="tw-scroll-mt-[52px] xl:tw-scroll-mt-[60px]">
                    <QuestionsHeader
                        {...recommendHeaderProps}
                        title="Does AI Recommend You?"
                        tooltip={{
                            title: 'Does AI Recommend You?',
                            content: [{ text: 'New questions each month, picked from the work we did for you.' }],
                        }}
                    />
                    {showRecommendCards() ? (
                        <div className="tw-space-y-6">
                            {rotating.map((question) => (
                                <QuestionAnswersCard key={question.qid} report={report} question={question} service={service} />
                            ))}
                        </div>
                    ) : (
                        <RecommendTable
                            report={report}
                            showMonths={range !== null}
                            months={recommendMonths.map((item) => ({
                                month: item,
                                questions: getQuestionsForMonth(report, item).filter((question) => question.kind === 'open'),
                            }))}
                        />
                    )}
                </section>
            )}
        </>
    )
}

/* ------------------------------------------------------------------------------------------------
 * Prototype-only: client switcher and the no-report state
 * ---------------------------------------------------------------------------------------------- */

function getClientId() {
    return new URLSearchParams(window.location.search).get('client_id')
}

function ClientSwitcher() {
    const { data } = useReport()
    const clients = (data?.ok ? data.report : data?.body)?.prototypeClients
    const current = clients?.find(({ key }) => key === getClientId()) ?? clients?.[0]

    const switchTo = (key: string) => {
        const params = new URLSearchParams(window.location.search)
        params.set('client_id', key)
        window.location.assign(`${window.location.pathname}?${params}`)
    }

    if (!clients) return null

    if (!current) {
        return (
            <p className="tw-fixed tw-bottom-4 tw-left-4 tw-z-40 tw-rounded-lg tw-bg-slate-900/90 tw-px-3 tw-py-2 tw-text-xs tw-font-semibold tw-uppercase tw-tracking-wide tw-text-cyan-300 tw-shadow-lg">
                Prototype · Sample data
            </p>
        )
    }

    return (
        <label className="tw-fixed tw-bottom-4 tw-left-4 tw-z-50 tw-flex tw-items-center tw-gap-2 tw-rounded-lg tw-bg-slate-900/90 tw-px-3 tw-py-2 tw-text-xs tw-text-white tw-shadow-lg">
            <span className="tw-font-semibold tw-uppercase tw-tracking-wide tw-text-cyan-300">Prototype client</span>
            <select
                value={current.key}
                onChange={(event) => switchTo(event.target.value)}
                className="tw-rounded tw-bg-slate-800 tw-px-2 tw-py-1 tw-text-white tw-border tw-border-slate-700"
            >
                {clients.map((client) => (
                    <option key={client.key} value={client.key}>
                        {client.label}
                    </option>
                ))}
            </select>
        </label>
    )
}

function NoReport({ reason }: { reason?: string }) {
    return (
        <Card.Container className="tw-p-8 tw-space-y-3">
            <h2 className="tw-text-2xl tw-font-semibold tw-text-slate-900 dark:tw-text-white">There’s no AI report for this month</h2>
            <p className="tw-text-slate-600 dark:tw-text-slate-300">{reason ?? 'Your Campaign Analytics are still up to date.'}</p>
            <a href="/campaign-analytics" className="tw-inline-flex tw-font-semibold tw-text-cyan-700 dark:tw-text-cyan-300 hover:tw-underline">
                Go to Campaign Analytics
            </a>
        </Card.Container>
    )
}

type FetchResult = { ok: true; report: AiReport } | { ok: false; body: AiReportNotReady | null }

async function fetchReport(clientId: string | null): Promise<FetchResult> {
    const response = await fetch(`/api/ai-report?${new URLSearchParams({ client_id: clientId ?? '' })}`)
    const body = await response.json().catch(() => null)

    if (response.ok && body && 'questions' in body) {
        return { ok: true, report: body as AiReport }
    }

    return { ok: false, body }
}

function useReport() {
    const clientId = getClientId()

    return useQuery(['ai-report', clientId], () => fetchReport(clientId), { staleTime: Infinity })
}

/* ------------------------------------------------------------------------------------------------
 * Page
 * ---------------------------------------------------------------------------------------------- */

/** Prototype: the By the Numbers chart is hidden for now; add ?chart=show to the address to see it */
const showNumbersChart = () => typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('chart') === 'show'

/**
 * Prototype: two versions of the page.
 * - "explore" (/test/ai-report): the first version, one question card style per question, to compare
 * - "fresh" (/): the current report ("v2" in comments), a clean pass with questions 1-5 all in question 3's style
 */
type PageVersion = 'explore' | 'fresh'

/** Sets the intro apart from the report below: a full-width line, with a shade above it that fades in from nothing */
function IntroShade({ children }: { children: ReactNode }) {
    return (
        <div className="tw-relative tw-pb-16">
            <div
                aria-hidden
                className="tw-pointer-events-none tw-absolute tw-bottom-0 tw-left-1/2 tw-h-64 tw-w-screen -tw-translate-x-1/2 tw-border-b tw-border-cyan-800/20 dark:tw-border-slate-700 tw-bg-gradient-to-b tw-from-transparent tw-to-cyan-700/[0.12] dark:tw-to-black/40"
            ></div>
            <div className="tw-relative">{children}</div>
        </div>
    )
}

function Content({ version }: { version: PageVersion }) {
    const { data } = useReport()

    if (!data) {
        return <div className="tw-min-h-[50vh]"></div>
    }

    if (!data.ok) {
        const reason = data.body && 'message' in data.body ? data.body.message : undefined

        return <NoReport reason={reason} />
    }

    const { report } = data
    const standard = report.questions.filter((question) => question.kind !== 'open')
    const rotating = report.questions.filter((question) => question.kind === 'open')

    const numbersTooltip = {
        title: 'By the Numbers',
        content: [
            {
                text: `We asked ChatGPT, Gemini and Google AI Mode ${report.questions.length} questions about your business. A win means the AI had your details right, or recommended you to someone looking for your kind of work.`,
            },
            { title: 'Knew You', text: 'Answers where the AI had your business details right, like your services and the areas you serve.' },
            { title: 'Recommended You', text: 'Answers where the AI mentioned your business when someone asked for your kind of work nearby.' },
        ],
    }

    return (
        <div className="tw-space-y-16">
            <IntroShade>
                <Overview report={report} version={version} />
            </IntroShade>

            {version === 'fresh' && <WorkSection inPlace={report.inPlace} activity={getActivity(report)} />}

            {version !== 'fresh' && <SelectDateRange />}

            {version === 'fresh' && showNumbersChart() && <WinsOverTime report={report} title="By the Numbers" tooltip={numbersTooltip} />}
            {version !== 'fresh' && (
                <Section.Container title="By the Numbers" tooltip={numbersTooltip}>
                    <Summary report={report} />
                </Section.Container>
            )}

            {version === 'fresh' ? (
                <QuestionSections report={report} />
            ) : (
                <>
                    <div id="questions" className="tw-scroll-mt-8">
                        <Section.Container
                            title="Does AI Know You?"
                            meta={<AskedOn report={report} />}
                            tooltip={{
                                title: 'Does AI Know You?',
                                content: [{ text: `The same ${standard.length} questions each month, so you can compare month to month.` }],
                            }}
                        >
                            <div className="tw-space-y-6">
                                <QuestionTabsCard report={report} question={standard[0]} />
                                <QuestionTopTabsCard report={report} question={standard[1]} number={2} />
                                <QuestionTopTabsCard report={report} question={standard[2]} number={3} flat />
                                <QuestionColumnsCard report={report} question={standard[3]} />
                                <QuestionTopTabsCard report={report} question={standard[4]} number={5} numbered />
                            </div>
                        </Section.Container>
                    </div>

                    {rotating.length > 0 && (
                        <Section.Container
                            title="Does AI Recommend You?"
                            meta={<AskedOn report={report} />}
                            tooltip={{ title: 'Does AI Recommend You?', content: [{ text: 'New questions each month, picked from the work we did for you.' }] }}
                        >
                            <QuestionList report={report} questions={rotating} />
                        </Section.Container>
                    )}
                </>
            )}

            {version === 'fresh' && <CampaignAnalyticsBanner />}
        </div>
    )
}

function Page({ version = 'fresh' }: { version?: PageVersion }) {
    return (
        <>
            <GlobalLoadingIndicatorProvider>
                <Content version={version} />
            </GlobalLoadingIndicatorProvider>
            <ClientSwitcher />
        </>
    )
}

export default withRootProvider(Page)
