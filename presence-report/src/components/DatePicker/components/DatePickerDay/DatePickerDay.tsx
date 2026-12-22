import clsx from 'clsx'
import { useContextDaysPropGetters, type DPDay, useDatePickerStateContext } from '@rehookify/datepicker'
import { isBetweenRange, isEndRange, isInRange, isSingleElementInRange, isStartRange } from '@/components/DatePicker/helpers/range'

interface DatePickerDayProps {
    entity: DPDay
}

export default function DatePickerDay(props: DatePickerDayProps) {
    const { entity } = props
    const { dayButton } = useContextDaysPropGetters()
    const context = useDatePickerStateContext()
    const { state: datePickerState } = context
    const isInSelectingMode = context.config.dates.mode === 'range' && context.selectedDates.length === 1

    return (
        <div
            key={entity.$date.toDateString()}
            className={clsx(
                'tw-w-10 tw-h-10 tw-text-slate-600 dark:tw-text-slate-300 tw-font-semibold tw-rounded-full',
                entity.now && !isInRange(entity.range) && 'tw-border-slate-300 dark:tw-border-slate-700 tw-border',
                {
                    'hover:tw-bg-slate-300 dark:hover:tw-bg-slate-700': entity.inCurrentMonth && !isInRange(entity.range) && !isInSelectingMode,
                    'tw-bg-slate-300 dark:tw-bg-slate-700': entity.inCurrentMonth && isInRange(entity.range) && !isSingleElementInRange(datePickerState),
                    '!tw-text-white': entity.selected,
                    'tw-rounded-none': isBetweenRange(entity.range),
                    'tw-rounded-tr-none tw-rounded-br-none': isStartRange(entity.range),
                    'tw-rounded-tl-none tw-rounded-bl-none': isEndRange(entity.range),
                }
            )}
        >
            {entity.inCurrentMonth && (
                <button
                    {...dayButton(entity)}
                    role="gridcell"
                    aria-current={isInRange(entity.range)}
                    className={clsx('tw-w-full tw-h-full', {
                        'tw-bg-slate-500 dark:tw-bg-slate-800 tw-rounded-full': entity.selected,
                    })}
                >
                    {parseInt(entity.day, 10)}
                </button>
            )}
        </div>
    )
}
