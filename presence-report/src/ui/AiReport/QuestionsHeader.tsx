// Prototype: sticky header for the question sections in v2. Title and help on the left, AI services and month on the right.
import { Listbox } from '@headlessui/react'
import clsx from 'clsx'
import type { MonthlyWins } from '@/helpers/aiReport/monthlyWins'
import { aiEngineNames, type AiEngineKey } from '@/types/aiReport'
import StickyHeader, { type StickyHeaderProps } from './StickyHeader'

export type ServiceFilter = AiEngineKey | 'all'

type QuestionsHeaderProps = StickyHeaderProps & {
    /** Newest first */
    months: MonthlyWins[]
    month: MonthlyWins
    onMonthChange: (key: string) => void
    engines: AiEngineKey[]
    service: ServiceFilter
    /** Off when the section already shows every AI side by side */
    showServices?: boolean
    onServiceChange: (service: ServiceFilter) => void
}

const SampleTag = ({ onDark = false }: { onDark?: boolean }) => (
    <span className={clsx('tw-text-xs tw-font-normal', onDark ? 'tw-text-slate-300' : 'tw-text-slate-500 dark:tw-text-slate-400')}>Sample</span>
)

export default function QuestionsHeader(props: QuestionsHeaderProps) {
    const { title, tooltip, months, month, onMonthChange, engines, service, showServices = true, onServiceChange } = props
    const services: ServiceFilter[] = ['all', ...engines]

    return (
        <StickyHeader title={title} tooltip={tooltip}>
            {(isStuck) => {
                // The stuck bar is dark in both light and dark mode, so its text turns light
                const idleColors = isStuck
                    ? 'tw-text-slate-100 hover:tw-bg-slate-500/50'
                    : 'tw-text-slate-600 dark:tw-text-white hover:tw-bg-slate-200 dark:hover:tw-bg-slate-600'
                // Same colors as the date bar's buttons (Button, secondary)
                const selectedColors = clsx('tw-bg-slate-500 tw-text-white', !isStuck && 'hover:tw-bg-slate-600')

                return (
                    <>
                        {/* Far right on desktop, after the tabs. Below that the tabs need a full row, so the month sits up beside the title */}
                        <Listbox
                            value={month.key}
                            onChange={onMonthChange}
                            as="div"
                            className="tw-relative tw-ml-auto lg:tw-ml-0 -tw-mr-1.5 sm:-tw-mr-3 lg:tw-order-last"
                        >
                            <Listbox.Button
                                aria-label={`Month: ${month.longLabel}`}
                                className={clsx(
                                    'tw-flex tw-items-center tw-gap-2 tw-whitespace-nowrap tw-rounded-md tw-border tw-border-transparent tw-px-1.5 sm:tw-px-3 tw-py-2 sm:tw-py-1.5 tw-text-sm sm:tw-text-[15px] sm:tw-leading-5 tw-font-semibold',
                                    idleColors
                                )}
                            >
                                {/* "Dec 2026" on phones, so it fits beside the title */}
                                <span className="sm:tw-hidden">{month.longLabel.replace(/^(\w{3})\w*/, '$1')}</span>
                                <span className="tw-hidden sm:tw-inline">{month.longLabel}</span>
                                {month.isSample && (
                                    <span className="tw-hidden sm:tw-inline">
                                        <SampleTag onDark={isStuck} />
                                    </span>
                                )}
                                {/* The span matters: Font Awesome swaps the <i> for an <svg>, and React can't insert the tag above next to a swapped node */}
                                <span aria-hidden>
                                    <i className="fa-solid fa-caret-down"></i>
                                </span>
                            </Listbox.Button>
                            <Listbox.Options className="tw-absolute tw-right-0 tw-top-full tw-z-10 tw-mt-1 tw-max-h-72 tw-w-56 tw-overflow-y-auto tw-rounded-lg tw-bg-white dark:tw-bg-slate-800 tw-py-1 tw-text-sm tw-shadow-lg tw-ring-1 tw-ring-slate-200 dark:tw-ring-slate-700 focus:tw-outline-none">
                                {months.map((item) => (
                                    <Listbox.Option
                                        key={item.key}
                                        value={item.key}
                                        className={({ active, selected }) =>
                                            clsx(
                                                'tw-flex tw-cursor-pointer tw-items-center tw-justify-between tw-px-4 tw-py-2 tw-text-slate-700 dark:tw-text-slate-200',
                                                active && 'tw-bg-cyan-50 dark:tw-bg-slate-700',
                                                selected && 'tw-font-semibold'
                                            )
                                        }
                                    >
                                        {item.longLabel}
                                        {item.isSample && <SampleTag />}
                                    </Listbox.Option>
                                ))}
                            </Listbox.Options>
                        </Listbox>

                        {/* From sm up, the tabs and month match the chart's date bar (Button, tab size) */}
                        {showServices && (
                            <div className="tw-w-full lg:tw-w-auto">
                                <div role="group" aria-label="AI service" className="-tw-mx-3 tw-flex tw-overflow-x-auto sm:tw-mx-0 sm:tw-gap-3">
                                    {services.map((item) => (
                                        <button
                                            key={item}
                                            type="button"
                                            aria-pressed={item === service}
                                            onClick={() => onServiceChange(item)}
                                            className={clsx(
                                                'tw-whitespace-nowrap tw-rounded-md tw-border tw-border-transparent tw-px-3 tw-py-2 sm:tw-py-1.5 tw-text-sm sm:tw-text-[15px] sm:tw-leading-5 tw-font-semibold',
                                                item === service ? selectedColors : idleColors
                                            )}
                                        >
                                            {item === 'all' ? 'All' : aiEngineNames[item]}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}
                    </>
                )
            }}
        </StickyHeader>
    )
}
