import { useContextCalendars, useContextDatePickerOffsetPropGetters } from '@rehookify/datepicker'
import splitArrayIntoChunks from '@/helpers/splitArrayIntoChunks'
import Day from '../DatePickerDay'
import type { DatePickerHeaderProps } from '../DatePickerHeader'
import DatePickerHeader from '../DatePickerHeader'

interface DatePickerCalendarProps extends Pick<DatePickerHeaderProps, 'onHeaderClick'> {
    onHeaderClick: () => void
}

const fullDayName: Record<string, string> = {
    Mon: 'Monday',
    Tue: 'Tuesday',
    Wed: 'Wednesday',
    Thu: 'Thusday',
    Fri: 'Friday',
    Sat: 'Saturday',
    Sun: 'Sunday',
}

export default function DatePickerCalendar(props: DatePickerCalendarProps) {
    const { onHeaderClick } = props
    const { weekDays, calendars } = useContextCalendars()
    const calendar = calendars[0]
    const { days, month, year } = calendar
    const weeks = splitArrayIntoChunks(days, 7)
    const { addOffset, subtractOffset } = useContextDatePickerOffsetPropGetters()
    const headerLabel = `${month.substring(0, 3)} ${year}`

    return (
        <div>
            <DatePickerHeader
                label={headerLabel}
                leftButtonProps={subtractOffset({ months: 1 })}
                rightButtonProps={addOffset({ months: 1 })}
                onHeaderClick={onHeaderClick}
            />

            <header aria-label="Days of the week" className="tw-flex tw-text-slate-700 dark:tw-text-slate-300 tw-text-sm tw-font-semibold">
                {weekDays.map((day) => (
                    <div key={`${month}-${day}`} className="tw-flex tw-justify-center tw-items-center tw-w-10 tw-h-10" aria-label={fullDayName[day]}>
                        {day.substring(0, 1)}
                    </div>
                ))}
            </header>

            <div role="grid">
                {weeks.map((weeks, index) => {
                    return (
                        // eslint-disable-next-line react/no-array-index-key
                        <div role="row" key={`${month}-week-${index}`} className="tw-flex">
                            {weeks.map((d) => (
                                <Day key={d.$date.toDateString()} entity={d} />
                            ))}
                        </div>
                    )
                })}
            </div>
        </div>
    )
}
