import { useContextDatePickerOffsetPropGetters, useContextMonths, useContextMonthsPropGetters, useDatePickerStateContext } from '@rehookify/datepicker'
import Button from '@/components/Button'
import type { MouseEvent } from 'react'
import DatePickerHeader, { type DatePickerHeaderProps } from '../DatePickerHeader'
import { afterMaxDate, beforeMinDate } from '@/components/DatePicker/helpers/compareDates'

interface DatePickerMonthsProps extends Pick<DatePickerHeaderProps, 'onHeaderClick'> {
    onSelected: () => void
}

export default function DatePickerMonths(props: DatePickerMonthsProps) {
    const { onHeaderClick, onSelected } = props
    const { months } = useContextMonths()
    const { monthButton } = useContextMonthsPropGetters()
    const { addOffset, subtractOffset } = useContextDatePickerOffsetPropGetters()
    const context = useDatePickerStateContext()

    const year = months[0].$date.getFullYear()
    const { minDate, maxDate } = context.config.dates

    return (
        <>
            <DatePickerHeader
                label={`${year}`}
                leftButtonProps={subtractOffset({ years: 1 })}
                rightButtonProps={addOffset({ years: 1 })}
                onHeaderClick={onHeaderClick}
            />

            <div className="tw-grid tw-grid-cols-3 tw-gap-3">
                {months.map((m) => {
                    const buttonProps = monthButton(m)
                    const isBeforeMinDate = beforeMinDate(m.$date, minDate)
                    const isAfterMaxDate = afterMaxDate(m.$date, maxDate)
                    const disabled = isBeforeMinDate || isAfterMaxDate

                    return (
                        <Button
                            variant="secondary"
                            type="ghost"
                            key={m.month + year}
                            className="tw-text-base tw-h-10"
                            {...buttonProps}
                            disabled={disabled}
                            onClick={(event: MouseEvent<HTMLElement>) => {
                                buttonProps.onClick?.(event)
                                onSelected()
                            }}
                        >
                            {m.month.substring(0, 3)}
                        </Button>
                    )
                })}
            </div>
        </>
    )
}
