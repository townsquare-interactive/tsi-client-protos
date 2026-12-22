// Prototype: "In Place for You Today" (one third) beside a larger, scrolling "What We're Working On" (two thirds).
import { useEffect, useRef, useState } from 'react'
import clsx from 'clsx'
import type { AiWorkItem } from '@/types/aiReport'
import { formatDate, getTitle, isLate, KindIcon, type Activity } from './ActivityLog'
import StickyHeader from './StickyHeader'

/** "24 online directory listings" -> { value: "24", label: "Online directory listings" } */
const parseItem = (item: string) => {
    const [, value = '', label] = item.match(/^([\d,]+)\s+(.+)$/) ?? [undefined, '', item]

    return { value, label: label.charAt(0).toUpperCase() + label.slice(1) }
}

function Steps({ title, items, upcoming = false }: { title: string; items: AiWorkItem[]; upcoming?: boolean }) {
    if (!items.length) {
        return null
    }

    return (
        <section>
            <h4 className="tw-sticky tw-top-0 tw-z-[1] tw-bg-white dark:tw-bg-slate-950 tw-px-6 sm:tw-px-8 tw-pb-2 tw-pt-5 tw-text-xs tw-font-semibold tw-uppercase tw-tracking-wide tw-text-slate-500 dark:tw-text-slate-300">
                {title}
            </h4>
            <ul className="tw-divide-y tw-divide-slate-100 dark:tw-divide-slate-800 tw-px-6 sm:tw-px-8">
                {items.map((item) => (
                    <li key={`${item.date}-${item.text}`} className="tw-flex tw-gap-4 tw-py-4">
                        <KindIcon kind={item.kind} />
                        <div className="tw-min-w-0 tw-flex-1">
                            <div className="tw-flex tw-items-baseline tw-justify-between tw-gap-4">
                                <p className="tw-font-semibold tw-text-slate-900 dark:tw-text-white">{getTitle(item)}</p>
                                <span className="tw-shrink-0 tw-text-sm tw-text-slate-500 dark:tw-text-slate-300">
                                    {upcoming && isLate(item) ? 'TBD' : <time dateTime={item.date}>{formatDate(item.date)}</time>}
                                </span>
                            </div>
                            {item.why && <p className="tw-mt-1 tw-text-sm tw-leading-relaxed tw-text-slate-600 dark:tw-text-slate-300">{item.why}</p>}
                        </div>
                    </li>
                ))}
            </ul>
        </section>
    )
}

function ActivityPanel({ done, upcoming, className }: Activity & { className?: string }) {
    const ref = useRef<HTMLDivElement>(null)
    const [hasMore, setHasMore] = useState(false)

    // Macs hide the scrollbar, so the list fades out at the bottom while there is more to see
    useEffect(() => {
        const list = ref.current
        if (!list) return

        const check = () => setHasMore(list.scrollHeight - list.scrollTop - list.clientHeight > 8)
        const observer = new ResizeObserver(check)

        check()
        observer.observe(list)
        list.addEventListener('scroll', check, { passive: true })
        return () => {
            observer.disconnect()
            list.removeEventListener('scroll', check)
        }
    }, [])

    return (
        <div className={clsx('tw-relative tw-overflow-hidden tw-bg-white dark:tw-bg-slate-950 tw-shadow-md', className)}>
            {/* From lg up the numbers beside it set the height */}
            <div
                ref={ref}
                data-activity-scroll
                tabIndex={0}
                role="region"
                aria-label="What We’re Working On"
                className="tw-max-h-[440px] tw-overflow-y-auto tw-pb-4 focus-visible:tw-outline focus-visible:tw-outline-2 -tw-outline-offset-2 tw-outline-cyan-500 lg:tw-absolute lg:tw-inset-0 lg:tw-max-h-none"
            >
                <Steps title="Latest updates" items={done} />
                <Steps title="Coming up" items={upcoming} upcoming />
            </div>
            <div
                aria-hidden
                className={clsx(
                    'tw-pointer-events-none tw-absolute tw-inset-x-0 tw-bottom-0 tw-z-[2] tw-h-16 tw-bg-gradient-to-t tw-from-white dark:tw-from-slate-950 tw-to-transparent tw-transition-opacity',
                    hasMore ? 'tw-opacity-100' : 'tw-opacity-0'
                )}
            ></div>
        </div>
    )
}

export default function WorkSection({ inPlace, activity }: { inPlace: string[]; activity: Activity }) {
    const hasNumbers = inPlace.length > 0
    const hasActivity = activity.done.length + activity.upcoming.length > 0

    if (!hasNumbers && !hasActivity) {
        return null
    }

    return (
        // Two cards on phones and tablets; from lg up they join into one, each with its headline above
        <div data-work-section className="tw-grid tw-gap-y-16 lg:tw-grid-cols-3">
            {hasNumbers && (
                <section className={clsx('tw-flex tw-flex-col', !hasActivity && 'lg:tw-col-span-3')}>
                    <StickyHeader
                        sticky={false}
                        title="In Place for You Today"
                        tooltip={{
                            title: 'In Place for You Today',
                            content: [{ text: 'The work we’ve done for you so far that helps people and AI find your business.' }],
                        }}
                    />
                    <div
                        data-in-place
                        className={clsx(
                            'tw-flex-1 tw-rounded-lg tw-bg-slate-50 dark:tw-bg-slate-900 tw-px-6 tw-py-3 tw-shadow-md',
                            hasActivity && 'lg:tw-min-h-[420px] lg:tw-rounded-r-none'
                        )}
                    >
                        <ul className="tw-flex tw-h-full tw-flex-col tw-divide-y tw-divide-slate-200 dark:tw-divide-slate-800">
                            {inPlace.map(parseItem).map(({ value, label }) => (
                                <li key={label} className="tw-flex tw-flex-1 tw-items-center tw-gap-4 tw-py-2.5">
                                    <span className="tw-w-10 tw-shrink-0 tw-text-2xl tw-font-bold tw-leading-7 tw-text-cyan-500 dark:tw-text-cyan-400">
                                        {value}
                                    </span>
                                    <span className="tw-text-sm tw-text-slate-600 dark:tw-text-slate-300">{label}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>
            )}

            {hasActivity && (
                // The updates card's "See all activity" jumps here; the margin keeps the headline clear of the top bar
                <section
                    id="all-activity"
                    className={clsx(
                        'tw-flex tw-min-w-0 tw-scroll-mt-[76px] xl:tw-scroll-mt-[84px] tw-flex-col',
                        hasNumbers ? 'lg:tw-col-span-2' : 'lg:tw-col-span-3'
                    )}
                >
                    <div className={clsx(hasNumbers && 'lg:tw-pl-8')}>
                        <StickyHeader
                            sticky={false}
                            title="What We’re Working On"
                            tooltip={{
                                title: 'What We’re Working On',
                                content: [{ text: 'What we finished lately, what’s scheduled next, and why each step helps you.' }],
                            }}
                        />
                    </div>
                    <ActivityPanel {...activity} className={clsx('tw-flex-1 tw-rounded-lg', hasNumbers ? 'lg:tw-rounded-l-none' : 'lg:tw-min-h-[420px]')} />
                </section>
            )}
        </div>
    )
}
