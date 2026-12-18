import { useState } from 'react'
import Button from '@/components/Button'
import DatePicker from '@/components/DatePicker'
import Modal from '@/components/Modal'
import Tabs from './MobileTabs'
import { dateRangeEntities } from '../../constants'
import { useFilters } from '@/hooks/useFilters'
import { FilterName } from '@/helpers/filters/types'
import { parseFilterDateRange, formatToFilterDateRange } from '@/helpers/filters/filterDateRange'
import { getPeriodLabel } from '../../helpers/getPeriodLabel'

export default function Mobile() {
    const { appliedFilters, currentFilters, canApplyCurrentFilters, applyFilters, updateFilter, resetCurrentFilters } = useFilters()
    const [isOpen, setIsOpen] = useState(false)

    const selectedDates = parseFilterDateRange(currentFilters[FilterName.Period])
    const label = getPeriodLabel(appliedFilters[FilterName.Period])

    const setSelectedDates = (dates: Date[]) => {
        updateFilter(FilterName.Period, formatToFilterDateRange(dates))
    }

    const closeModal = () => {
        setIsOpen(false)
    }

    const afterModalClosed = () => {
        resetCurrentFilters()
    }

    const openModal = () => {
        setIsOpen(true)
    }

    const handleApplyClicked = () => {
        applyFilters()
        closeModal()
    }

    return (
        <>
            <Button
                onClick={openModal}
                variant="secondary"
                type="ghost"
                size="lg"
                className="tw-bg-white dark:!tw-bg-slate-900 tw-text-slate-600 dark:!tw-text-white active:!tw-bg-slate-700 active:!tw-border-slate-700 active:!tw-text-white tw-w-full tw-justify-between"
            >
                {label}
                <i className="fa-solid fa-calendar-lines tw-w-4 tw-h-6"></i>
            </Button>

            <Modal
                isOpen={isOpen}
                closeModal={closeModal}
                afterClose={afterModalClosed}
                footer={
                    <div className="tw-p-8 tw-py-6 tw-flex tw-space-x-2.5">
                        <Button variant="light" className="tw-w-full" onClick={closeModal}>
                            Cancel
                        </Button>

                        <Button className="tw-w-full" disabled={!canApplyCurrentFilters} onClick={handleApplyClicked}>
                            OK
                        </Button>
                    </div>
                }
            >
                <Tabs
                    entities={[
                        {
                            id: 'date-ranges',
                            label: 'Date Ranges',
                            content: (
                                <div className="tw-w-full tw-flex tw-flex-col tw-gap-3">
                                    {dateRangeEntities.map((entity) => (
                                        <Button
                                            key={entity.value}
                                            type={currentFilters[FilterName.Period] === entity.value ? 'standart' : 'ghost'}
                                            onClick={() => updateFilter(FilterName.Period, entity.value)}
                                        >
                                            {entity.labelByDevice.mobile}
                                        </Button>
                                    ))}
                                </div>
                            ),
                        },
                        {
                            id: 'select-dates',
                            label: 'Select Dates',
                            content: (
                                <div className="tw-flex tw-justify-center">
                                    <DatePicker selectedDates={selectedDates} onDatesChange={setSelectedDates} />
                                </div>
                            ),
                        },
                    ]}
                />
            </Modal>
        </>
    )
}
