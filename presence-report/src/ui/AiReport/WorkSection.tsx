// Prototype: "What TSI Did for You". The numbers in place (one third) beside a larger, scrolling activity list (two thirds).
import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import clsx from 'clsx'
import type { AiWorkItem } from '@/types/aiReport'
import { getTitle, KindIcon, StatusDate, type Activity } from './ActivityLog'
import StickyHeader from './StickyHeader'
import UpdateFilter, { getKindType, getTextType, type UpdateType } from './UpdateFilter'

const TITLE = 'What TSI Did for You'
const NUMBERS_TITLE = 'What We’ve Done So Far'
const ACTIVITY_TITLE = 'What We’re Working On'

/** "24 online directory listings" -> { value: "24", label: "Online directory listings" } */
const parseItem = (item: string) => {
    const [, value = '', label] = item.match(/^([\d,]+)\s+(.+)$/) ?? [undefined, '', item]

    return { value, label: label.charAt(0).toUpperCase() + label.slice(1) }
}

const NoneOfType = ({ children }: { children: string }) => (
    <p className="tw-text-sm tw-text-slate-500 dark:tw-text-slate-300">{children}</p>
)

/** Same as the updates card at the top. In dark mode this panel is a shade lighter than that card, so the squares are too */
const ICON_COLORS = 'tw-bg-[#0a1635] dark:tw-bg-slate-800 tw-text-slate-400'

function Steps({ items }: { items: AiWorkItem[] }) {
    return (
        <ul className="tw-divide-y tw-divide-slate-100 dark:tw-divide-slate-800 tw-px-6 sm:tw-px-8">
            {items.map((item) => (
                <li key={`${item.date}-${item.text}`} className="tw-flex tw-gap-4 tw-py-4 first:tw-pt-2">
                    <KindIcon kind={item.kind} className={ICON_COLORS} />
                    <div className="tw-min-w-0 tw-flex-1">
                        <div className="sm:tw-flex sm:tw-items-baseline sm:tw-justify-between sm:tw-gap-4">
                            <p className="tw-font-semibold tw-text-slate-900 dark:tw-text-white">{getTitle(item)}</p>
                            <StatusDate item={item} className="tw-shrink-0 tw-text-sm" />
                        </div>
                        {item.why && <p className="tw-mt-1 tw-text-sm tw-leading-relaxed tw-text-slate-600 dark:tw-text-slate-300">{item.why}</p>}
                    </div>
                </li>
            ))}
        </ul>
    )
}

type ActivityTab = 'all' | 'upcoming' | 'completed'

const ACTIVITY_TABS: { value: ActivityTab; label: string }[] = [
    { value: 'all', label: 'All' },
    { value: 'upcoming', label: 'Upcoming' },
    { value: 'completed', label: 'Completed' },
]

function ActivityList({ done, upcoming, tab, isFiltered }: Activity & { tab: ActivityTab; isFiltered: boolean }) {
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

    // Finished steps newest first, then what's coming, soonest first. Same order as the updates card at the top
    const items = { all: [...done, ...upcoming], upcoming, completed: done }[tab]
    const kind = { all: 'recent or upcoming', upcoming: 'upcoming', completed: 'completed' }[tab]

    return (
        // From lg up the numbers beside it set the height, so the list takes what's left without adding to it
        <div className="tw-relative tw-flex tw-flex-col lg:tw-min-h-0 lg:tw-grow lg:tw-basis-0">
            <div
                ref={ref}
                data-activity-scroll
                tabIndex={0}
                role="region"
                aria-label={ACTIVITY_TITLE}
                className="tw-max-h-[440px] tw-overflow-y-auto tw-pb-4 focus-visible:tw-outline focus-visible:tw-outline-2 -tw-outline-offset-2 tw-outline-cyan-500 lg:tw-max-h-none lg:tw-grow lg:tw-basis-0"
            >
                {items.length ? (
                    <Steps items={items} />
                ) : (
                    <div className="tw-px-6 sm:tw-px-8 tw-pt-1">
                        <NoneOfType>{`No ${kind} updates${isFiltered ? ' of this type' : ' right now'}.`}</NoneOfType>
                    </div>
                )}
            </div>
            <div
                aria-hidden
                className={clsx(
                    'tw-pointer-events-none tw-absolute tw-inset-x-0 tw-bottom-0 tw-z-[2] tw-h-16 tw-bg-gradient-to-t tw-from-white dark:tw-from-slate-900 tw-to-transparent tw-transition-opacity',
                    hasMore ? 'tw-opacity-100' : 'tw-opacity-0'
                )}
            ></div>
        </div>
    )
}

function ActivityPanel({ type, className, ...activity }: Activity & { type: UpdateType | null; className?: string }) {
    const [tab, setTab] = useState<ActivityTab>('all')

    return (
        <div className={clsx('tw-flex tw-flex-col tw-overflow-hidden tw-bg-white dark:tw-bg-slate-900 tw-shadow-md', className)}>
            <div className="tw-flex tw-flex-wrap tw-items-center tw-justify-between tw-gap-x-4 tw-gap-y-2 tw-px-6 sm:tw-px-8 tw-pb-4 tw-pt-6">
                {/* Campaign Analytics' heading for the plain side of a card */}
                <h4 className="tw-text-lg tw-font-semibold tw-text-cyan-400">{ACTIVITY_TITLE}</h4>
                {/* Same colors as the tabs in the question headers. The negative margins keep the row as tall as the heading */}
                <div role="group" aria-label="Status" className="sm:-tw-my-0.5 tw-flex tw-gap-1">
                    {ACTIVITY_TABS.map(({ value, label }) => (
                        <button
                            key={value}
                            type="button"
                            aria-pressed={value === tab}
                            onClick={() => setTab(value)}
                            className={clsx(
                                'tw-whitespace-nowrap tw-rounded-md tw-px-3 tw-py-1.5 tw-text-sm tw-font-semibold',
                                value === tab
                                    ? 'tw-bg-slate-500 tw-text-white hover:tw-bg-slate-600'
                                    : 'tw-text-slate-600 dark:tw-text-white hover:tw-bg-slate-200 dark:hover:tw-bg-slate-600'
                            )}
                        >
                            {label}
                        </button>
                    ))}
                </div>
            </div>
            {/* The key starts the list back at the top when the tab or the type changes */}
            <ActivityList key={`${tab}-${type}`} {...activity} tab={tab} isFiltered={type !== null} />
        </div>
    )
}

export default function WorkSection({ inPlace, activity }: { inPlace: string[]; activity: Activity }) {
    const [type, setType] = useState<UpdateType | null>(null)
    const sectionRef = useRef<HTMLElement>(null)
    const hasNumbers = inPlace.length > 0
    const hasActivity = activity.done.length + activity.upcoming.length > 0

    if (!hasNumbers && !hasActivity) {
        return null
    }

    const types = new Set([...inPlace.map(getTextType), ...[...activity.done, ...activity.upcoming].map(({ kind }) => getKindType(kind))])
    const numbers = inPlace.filter((item) => !type || getTextType(item) === type)
    const ofType = (items: AiWorkItem[]) => items.filter(({ kind }) => !type || getKindType(kind) === type)

    // The cards can get much shorter, so once the header is stuck, start from the top of the section instead of leaving the results behind it
    const onSelect = (next: UpdateType | null) => {
        const section = sectionRef.current
        const isScrolled = section && section.getBoundingClientRect().top < parseFloat(getComputedStyle(section).scrollMarginTop)

        flushSync(() => setType(next))
        if (isScrolled) section.scrollIntoView()
    }

    return (
        // The scroll margin is the top nav's height
        <section ref={sectionRef} data-work-section className="tw-scroll-mt-[52px] xl:tw-scroll-mt-[60px]">
            <StickyHeader
                title={TITLE}
                tooltip={{
                    title: TITLE,
                    content: [{ text: 'Work that helps people and AI find your business: what’s in place, what we finished lately and what’s scheduled next.' }],
                }}
            >
                {(isStuck) => types.size > 1 && <UpdateFilter types={types} selected={type} onSelect={onSelect} onDark={isStuck} />}
            </StickyHeader>

            {/* Two cards on phones and tablets; from lg up they join into one.
                Same colors as the Business Generation card: the numbers on the shaded side, the list on the plain side */}
            <div className="tw-grid tw-gap-y-4 lg:tw-grid-cols-3">
                {hasNumbers && (
                    <div
                        data-in-place
                        className={clsx(
                            'tw-flex tw-flex-col tw-rounded-lg tw-bg-slate-50 dark:tw-bg-slate-950 tw-px-6 tw-pb-4 tw-pt-6 tw-shadow-md',
                            hasActivity ? 'lg:tw-min-h-[468px] lg:tw-rounded-r-none' : 'lg:tw-col-span-3'
                        )}
                    >
                        {/* Campaign Analytics' heading for the shaded side of a card */}
                        <h4 className="tw-mb-2 tw-text-base tw-font-semibold tw-leading-7 tw-text-slate-600 dark:tw-text-slate-300">{NUMBERS_TITLE}</h4>
                        {!numbers.length && (
                            <div className="tw-py-1">
                                <NoneOfType>No totals for this type yet.</NoneOfType>
                            </div>
                        )}
                        {/* Tiles, two across, with the Emails/SMS card's dividers: full lines between rows, and short ones between columns that don't touch them.
                            All rows share the height; a few filtered ones stay together at the top */}
                        <ul className={clsx('tw-grid tw-grid-cols-2', type ? 'tw-content-start' : 'tw-flex-1 tw-auto-rows-fr')}>
                            {numbers.map(parseItem).map(({ value, label }, index) => (
                                // With an odd number of tiles, the last one fills its row
                                <li
                                    key={label}
                                    className={clsx(
                                        'tw-flex tw-min-w-0 tw-border-slate-200 dark:tw-border-slate-800 tw-py-3 last:odd:tw-col-span-2',
                                        index > 1 && 'tw-border-t'
                                    )}
                                >
                                    <div
                                        className={clsx(
                                            'tw-flex tw-min-w-0 tw-flex-1 tw-flex-col tw-border-slate-200 dark:tw-border-slate-800',
                                            index % 2 ? 'tw-border-l tw-pl-4 sm:tw-pl-6' : 'tw-pr-4'
                                        )}
                                    >
                                        <p className="tw-text-2xl tw-font-bold tw-leading-7 tw-text-cyan-500 dark:tw-text-cyan-400">{value}</p>
                                        <p className="tw-mt-auto tw-pt-0.5 tw-text-pretty tw-text-sm tw-leading-snug tw-text-slate-600 dark:tw-text-slate-300">{label}</p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}

                {hasActivity && (
                    // The updates card's "See all activity" jumps here. The margin clears the top bar and the sticky headline, which is two lines on the narrowest phones
                    <div
                        id="all-activity"
                        className={clsx(
                            'tw-flex tw-min-w-0 tw-scroll-mt-[128px] max-[350px]:tw-scroll-mt-[164px] lg:tw-scroll-mt-[142px] xl:tw-scroll-mt-[150px] tw-flex-col',
                            hasNumbers ? 'lg:tw-col-span-2' : 'lg:tw-col-span-3'
                        )}
                    >
                        <ActivityPanel
                            type={type}
                            done={ofType(activity.done)}
                            upcoming={ofType(activity.upcoming)}
                            className={clsx('tw-flex-1 tw-rounded-lg', hasNumbers ? 'lg:tw-rounded-l-none lg:tw-border-l tw-border-slate-200 dark:tw-border-slate-800' : 'lg:tw-min-h-[468px]')}
                        />
                    </div>
                )}
            </div>
        </section>
    )
}
