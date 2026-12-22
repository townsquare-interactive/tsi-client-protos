// Prototype: this month's activity beside the v2 intro, one card per kind of work. The full list is in WorkSection.
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import clsx from 'clsx'
import type { AiReport, AiWorkItem } from '@/types/aiReport'

/** The API's titles are full sentences ("We posted on your Google profile: Backsplashes"), so swap the opening for a short label */
const KIND_LABEL: Record<string, string> = {
    gbp_post: 'Google post',
    local_page: 'New local page',
    faq: 'New FAQ answers',
}

export const getTitle = ({ kind, text }: AiWorkItem) => {
    const label = KIND_LABEL[kind]
    const topicStart = text.indexOf(': ')

    return label && topicStart > -1 ? `${label}: ${text.slice(topicStart + 2)}` : text
}

export const formatDate = (date: string) => new Date(`${date}T12:00:00Z`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' })

/** Finished steps newest first, then scheduled ones soonest first */
export const getActivity = (report: AiReport) => ({
    done: report.work.filter(({ status }) => status === 'live').sort((a, b) => b.date.localeCompare(a.date)),
    upcoming: report.work.filter(({ status }) => status === 'scheduled').sort((a, b) => a.date.localeCompare(b.date)),
})

export type Activity = ReturnType<typeof getActivity>

/** A scheduled step whose date has passed */
export const isLate = (item: AiWorkItem) => item.date < new Date().toLocaleDateString('en-CA') // YYYY-MM-DD

const KIND_ICON: Record<string, string> = {
    gbp_post: 'fa-brands fa-google',
    local_page: 'fa-solid fa-location-dot',
    faq: 'fa-solid fa-message-question',
    listing_dedup: 'fa-solid fa-list-check',
}

/**
 * One note per kind of work, from the AI Visibility Audit portal mockup. The API's own `why` is written for each step; WorkSection shows that one.
 * Kinds without a note here fall back to it. The mockup also has these, for when the API sends those kinds:
 * - New page: More pages about what you do give search engines and AI assistants more reasons to send people your way.
 * - Blog post: Fresh articles answer the questions your customers are searching for and show you know your trade.
 * - AI check: Each month we check what AI assistants say about you, so we know what to work on next.
 */
const KIND_WHY: Record<string, string> = {
    gbp_post: 'Regular posts keep your Google profile fresh, so people can see you’re open, active and ready to help.',
    faq: 'Clear answers to common questions help customers decide faster and give AI assistants facts to repeat about you.',
    local_page: 'A page for each town you serve helps people nearby find you when they look for help in their area.',
    listing_dedup: 'Removing duplicate listings keeps your reviews and calls in one place instead of splitting them.',
}

export const KindIcon = ({
    kind,
    className = 'tw-bg-cyan-50 tw-text-cyan-700 dark:tw-bg-slate-800 dark:tw-text-cyan-300',
}: {
    kind: string
    className?: string
}) => (
    <span aria-hidden className={clsx('tw-flex tw-h-9 tw-w-9 tw-shrink-0 tw-items-center tw-justify-center tw-rounded-inner', className)}>
        <i className={KIND_ICON[kind] ?? 'fa-solid fa-check'}></i>
    </span>
)

/** The report month's steps: finished ones newest first, then what's still coming */
export const getMonthActivity = (report: AiReport) => {
    const { done, upcoming } = getActivity(report)

    return [...done, ...upcoming].filter(({ date }) => date.slice(0, 7) === report.sendDate.slice(0, 7))
}

/** One and many. Kinds without a name here fall back to "updates" */
const KIND_NAME: Record<string, [string, string]> = {
    gbp_post: ['Google post', 'Google posts'],
    local_page: ['new local page', 'new local pages'],
    faq: ['FAQ update', 'FAQ updates'],
    listing_dedup: ['listing cleanup', 'listing cleanups'],
}

/** "We posted on your Google profile: Backsplashes" -> "Backsplashes" */
const getTopic = ({ text }: AiWorkItem) => text.slice(text.indexOf(': ') > -1 ? text.indexOf(': ') + 2 : 0)

const groupByKind = (items: AiWorkItem[]) => {
    const groups = new Map<string, AiWorkItem[]>()
    items.forEach((item) => groups.set(item.kind, [...(groups.get(item.kind) ?? []), item]))

    return [...groups].map(([kind, steps]) => ({ kind, steps }))
}

function KindCard({ kind, steps }: { kind: string; steps: AiWorkItem[] }) {
    const why = KIND_WHY[kind] ?? steps[0].why
    const [one, many] = KIND_NAME[kind] ?? ['update', 'updates']
    const done = steps.filter(({ status }) => status === 'live').length
    const summary = [done > 0 && `${done} done`, done < steps.length && `${steps.length - done} coming up`].filter(Boolean).join(' · ')

    return (
        <div className="tw-flex tw-flex-col [grid-area:1/1] tw-rounded-lg tw-bg-cyan-50 dark:tw-bg-slate-950 tw-p-5 tw-shadow-[0_10px_24px_-6px_rgba(0,77,91,0.25)] dark:tw-shadow-[0_10px_24px_-4px_rgba(0,0,0,0.6)]">
            {/* The title centers on the icon; the summary sits below both.
                No bleed: the rule sits inside the card's padding, like the note's rule at the bottom */}
            <div className="tw-border-b tw-border-slate-300 dark:tw-border-slate-700 tw-pb-4">
                <div className="tw-flex tw-items-center tw-justify-between tw-gap-3">
                    <h4 className="tw-text-lg tw-font-semibold tw-leading-snug tw-text-slate-900 dark:tw-text-white">
                        {steps.length} {steps.length === 1 ? one : many}
                    </h4>
                    {/* Dark blue; in dark mode the card is that dark already, so it takes the note's lighter blue */}
                    <KindIcon kind={kind} className="tw-bg-[#0a1635] dark:tw-bg-slate-900 tw-text-slate-400" />
                </div>
                <p className="-tw-mt-0.5 tw-text-sm tw-text-slate-600 dark:tw-text-slate-300">{summary}</p>
            </div>

            <ul className="tw-mt-4 tw-space-y-3 tw-text-base tw-leading-snug">
                {steps.map((item) => {
                    const isDone = item.status === 'live'

                    return (
                        <li key={`${item.date}-${item.text}`} className="tw-py-2">
                            <p className="tw-text-pretty tw-text-slate-700 dark:tw-text-slate-200">
                                <span className="tw-sr-only">{isDone ? 'Done: ' : 'Coming up: '}</span>
                                {/* Keeps "24-hour" on one line */}
                                {getTopic(item).replace(/(\d)-(?=\w)/g, '$1-\u2060')}
                            </p>
                            {/* The icon and the date share the status color */}
                            <p
                                className={clsx(
                                    'tw-mt-0.5 tw-flex tw-items-center tw-gap-1.5 tw-text-sm',
                                    isDone ? 'tw-text-emerald-700 dark:tw-text-emerald-400' : 'tw-text-slate-500 dark:tw-text-slate-300'
                                )}
                            >
                                <span aria-hidden className="tw-text-xs">
                                    <i className={clsx('fa-solid', isDone ? 'fa-circle-check' : 'fa-clock')}></i>
                                </span>
                                {/* A scheduled step can be running late; a past date would read as a mistake, so it shows TBD */}
                                {!isDone && isLate(item) ? 'TBD' : <time dateTime={item.date}>{formatDate(item.date)}</time>}
                            </p>
                        </li>
                    )
                })}
            </ul>

            {/* At the bottom, so the notes line up from card to card. The minimum height fits the longest note (three lines), so the rules match */}
            {why && (
                <div className="tw-mt-auto tw-pt-5">
                    <div className="tw-min-h-[109px] tw-border-t tw-border-slate-300 dark:tw-border-slate-700 tw-pt-4">
                        <p className="tw-text-sm tw-font-semibold tw-text-slate-400">Why this helps</p>
                        <p className="tw-mt-1 tw-text-pretty tw-text-sm tw-leading-relaxed tw-text-slate-400">{why}</p>
                    </div>
                </div>
            )}
        </div>
    )
}

export default function ActivityLog({ items, month }: { items: AiWorkItem[]; month: string }) {
    const groups = groupByKind(items)
    const count = groups.length
    const isLooping = count > 1
    // To loop without a visible jump, the row has a copy of the last card in front and of the first card at the end.
    // Landing on a copy swaps it for the real card, which looks identical.
    const slides = isLooping ? [groups[count - 1], ...groups, groups[0]] : groups

    const listRef = useRef<HTMLUListElement>(null)
    /** Where the row is heading, as a place in `slides`, so quick clicks add up */
    const targetRef = useRef(1)
    const settleTimer = useRef<number>()
    const [current, setCurrent] = useState(0)

    const toCard = (slide: number) => (slide - 1 + count) % count
    const getStep = (list: HTMLUListElement) => (list.children[1] as HTMLElement).offsetLeft - (list.children[0] as HTMLElement).offsetLeft

    useLayoutEffect(() => {
        const list = listRef.current
        if (list && isLooping) list.scrollTo({ left: getStep(list), behavior: 'instant' })
    }, [isLooping])

    useEffect(() => () => window.clearTimeout(settleTimer.current), [])

    /** Moves from a copy to the real card, a full round away */
    const leaveCopy = (list: HTMLUListElement) => {
        const round = targetRef.current === 0 ? count : targetRef.current === count + 1 ? -count : 0
        if (!round) return

        targetRef.current += round
        list.scrollTo({ left: list.scrollLeft + round * getStep(list), behavior: 'instant' })
    }

    const goTo = (getSlide: (from: number) => number) => {
        const list = listRef.current
        if (!list) return

        leaveCopy(list)
        targetRef.current = getSlide(targetRef.current)
        setCurrent(toCard(targetRef.current))
        list.scrollTo({ left: targetRef.current * getStep(list) })
    }

    // Covers swiping: once the row stops, whichever card it stopped on is the current one
    const onScroll = () => {
        window.clearTimeout(settleTimer.current)
        settleTimer.current = window.setTimeout(() => {
            const list = listRef.current
            if (!list || !isLooping) return

            targetRef.current = Math.round(list.scrollLeft / getStep(list))
            setCurrent(toCard(targetRef.current))
            leaveCopy(list)
        }, 120)
    }

    const arrow = (label: string, icon: string, direction: 1 | -1) => (
        <button
            type="button"
            aria-label={label}
            onClick={() => goTo((from) => from + direction)}
            className="tw-flex tw-h-9 tw-w-9 tw-items-center tw-justify-center tw-rounded-full tw-text-sm tw-text-slate-600 dark:tw-text-white hover:tw-bg-slate-200 dark:hover:tw-bg-slate-600"
        >
            <i className={clsx('fa-solid', icon)}></i>
        </button>
    )

    return (
        <section data-activity-log className="tw-mx-auto tw-w-full tw-min-w-0 tw-max-w-[360px] md:tw-max-w-[320px] lg:tw-max-w-[360px]">
            {/* Same style as the "Your AI Report" line beside it, with a short month ("Dec 2026") */}
            <h3 className="tw-mb-4 tw-text-sm tw-font-semibold tw-uppercase tw-tracking-wide tw-text-cyan-700 dark:tw-text-cyan-300">
                Your Content Updates • {month.replace(/^(\w{3})\w*/, '$1')}
            </h3>

            {/* All cards share one row, so they're all as tall as the longest and nothing jumps.
                The row clips what's outside it, so its padding (undone by the margins) leaves room for the cards' shadows.
                The invisible "before" behind each card makes it at least 3:4, and lets a long list make it taller (aspect-ratio wouldn't) */}
            <ul
                ref={listRef}
                onScroll={onScroll}
                className="tw-relative -tw-mx-6 -tw-mb-10 tw-flex tw-snap-x tw-snap-mandatory tw-scroll-px-6 tw-gap-12 tw-overflow-x-auto tw-px-6 tw-pb-10 tw-scroll-smooth motion-reduce:tw-scroll-auto [scrollbar-width:none] [&::-webkit-scrollbar]:tw-hidden"
            >
                {slides.map(({ kind, steps }, slide) => (
                    <li
                        key={slide}
                        aria-hidden={isLooping && slide !== current + 1}
                        className="tw-grid tw-w-full tw-shrink-0 tw-snap-start tw-grid-cols-1 before:tw-pb-[133.333%] before:tw-content-[''] before:[grid-area:1/1]"
                    >
                        <KindCard kind={kind} steps={steps} />
                    </li>
                ))}
            </ul>

            {isLooping && (
                <div className="tw-relative tw-mx-auto tw-mt-6 tw-flex tw-w-fit tw-items-center tw-gap-2 tw-rounded-full tw-bg-white dark:tw-bg-slate-900 tw-p-1">
                    {arrow('Previous card', 'fa-chevron-left', -1)}
                    <div className="tw-flex tw-items-center">
                        {groups.map(({ kind, steps }, index) => (
                            <button
                                key={kind}
                                type="button"
                                aria-label={`Card ${index + 1} of ${groups.length}`}
                                aria-current={index === current || undefined}
                                onClick={() => goTo(() => index + 1)}
                                className="tw-px-[3px] tw-py-2"
                            >
                                {/* Same dots as the phone tables (SwiperPagination) */}
                                <span
                                    className={clsx(
                                        'tw-block tw-h-2.5 tw-rounded-full tw-transition-all',
                                        index === current ? 'tw-w-6 tw-bg-slate-500 dark:tw-bg-slate-300' : 'tw-w-2.5 tw-bg-slate-300 dark:tw-bg-slate-600'
                                    )}
                                ></span>
                            </button>
                        ))}
                    </div>
                    {arrow('Next card', 'fa-chevron-right', 1)}
                </div>
            )}

            {/* Down to What We're Working On; same style as the jump link beside it */}
            <a
                href="#all-activity"
                className="tw-relative tw-mx-auto tw-mt-5 tw-flex tw-w-fit tw-items-center tw-gap-2 tw-font-semibold tw-text-cyan-700 dark:tw-text-cyan-300 hover:tw-underline"
            >
                See all activity
                <i className="fa-solid fa-arrow-down"></i>
            </a>
        </section>
    )
}
