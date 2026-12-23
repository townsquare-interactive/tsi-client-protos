import { useState } from 'react'
import clsx from 'clsx'
import { FilterName, type Filters } from '@/helpers/filters/types'
import { useFilters } from '@/hooks/useFilters'
import Button from '@/components/Button'
import DatePicker from '@/components/DatePicker'
import Popover from '@/components/Popover'
import { dateRangeEntities } from '../../constants'
import { parseFilterDateRange, formatToFilterDateRange } from '@/helpers/filters/filterDateRange'
import { resolvePeriod } from '../../helpers/resolvePeriod'
import { onDarkColors } from '../../helpers/onDarkColors'
import type { DateRangeOptions } from '../../SelectDateRange'
import { useSearchParams } from '@/hooks/useSearchParams'

export default function DateRangeDesktop({ periods, inHeader = false, onDark = false }: DateRangeOptions) {
    const { getPagePath } = useSearchParams()
    const { appliedFilters, currentFilters, canApplyCurrentFilters, applyFilters, updateFilter, resetCurrentFilters } = useFilters()
    const [isPopoverVisible, setIsPopoverVisible] = useState(false)

    const selectedDates = parseFilterDateRange(currentFilters[FilterName.Period])

    const closePopover = () => setIsPopoverVisible(false)
    const openPopover = () => setIsPopoverVisible(true)

    const afterPopoverClosed = () => {
        resetCurrentFilters()
    }

    const setSelectedDates = (dates: Date[]) => {
        updateFilter(FilterName.Period, formatToFilterDateRange(dates))
    }

    const handleApplyClicked = () => {
        applyFilters()
        closePopover()
    }

    const handlePredefinedClicked = (value: Filters[FilterName.Period]) => (event: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
        event.preventDefault()

        updateFilter(FilterName.Period, value)
        applyFilters()
    }

    return (
        <>
            <div className="tw-flex tw-space-x-3">
                {dateRangeEntities
                    .filter(({ value }) => !periods || periods.includes(value))
                    .map((entity) => {
                        const href = getPagePath(typeof window === 'undefined' ? '/' : window.location.pathname, {
                            // Prototype: stay on the current page (AI Report and Campaign Analytics both use this bar)
                            [FilterName.Period]: entity.value,
                        })
                        const isActive = resolvePeriod(appliedFilters[FilterName.Period], periods) === entity.value

                        return (
                            <Button
                                as="a"
                                href={href}
                                key={entity.value}
                                size="tab"
                                className={onDark ? (isActive ? onDarkColors.selected : onDarkColors.idle) : undefined}
                                type={isActive ? 'standart' : 'ghost'}
                                variant="secondary"
                                onClick={handlePredefinedClicked(entity.value)}
                            >
                                {entity.labelByDevice.desktop}
                            </Button>
                        )
                    })}
            </div>

            <Popover
                label="Select Dates"
                isOpen={isPopoverVisible}
                buttonClassName={clsx(
                    !inHeader && !onDark && 'tw-bg-white dark:tw-bg-slate-900 active:!tw-bg-slate-700 active:!tw-border-slate-700 active:!tw-text-white',
                    onDark && onDarkColors.idle
                )}
                onOpen={openPopover}
                onClose={closePopover}
                afterClose={afterPopoverClosed}
            >
                <div className="tw-overflow-hidden tw-rounded-lg tw-shadow-lg tw-bg-white dark:tw-bg-slate-900 tw-divide-y tw-divide-slate-100 dark:tw-divide-slate-800">
                    <div className="tw-pt-6 tw-pb-3 tw-px-7">
                        <DatePicker selectedDates={selectedDates} onDatesChange={setSelectedDates} />
                    </div>

                    <div className="tw-flex tw-justify-end tw-gap-x-2.5 tw-py-4 tw-px-6">
                        <Button size="sm" variant="secondary" type="ghost" onClick={closePopover}>
                            Cancel
                        </Button>

                        <Button size="sm" onClick={handleApplyClicked} disabled={!canApplyCurrentFilters}>
                            OK
                        </Button>
                    </div>
                </div>
            </Popover>
        </>
    )
}
