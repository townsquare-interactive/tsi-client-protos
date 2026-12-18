import { DatePickerStateProvider } from '@rehookify/datepicker'
import DatePickerContent from './components/DatePickerContent'

export interface DatePickerProps {
    selectedDates: Date[]
    onDatesChange: (dates: Date[]) => void
    minDate?: Date
    maxDate?: Date
}

export default function DatePicker(props: DatePickerProps) {
    const { selectedDates, onDatesChange } = props

    const currentDate = new Date()
    const currentYear = currentDate.getFullYear()
    const currentMonth = currentDate.getMonth()
    const minDate = props.minDate ?? new Date(2016, 0, 1)
    const maxDate = props.maxDate ?? new Date(currentYear, currentMonth + 1, 0)

    return (
        <DatePickerStateProvider
            config={{
                selectedDates,
                onDatesChange,
                dates: {
                    mode: 'range',
                    minDate,
                    maxDate,
                    toggle: true,
                },
                calendar: {
                    mode: 'fluid',
                },
            }}
        >
            <DatePickerContent />
        </DatePickerStateProvider>
    )
}
