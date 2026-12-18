import { useState } from 'react'
import Calendar from '../DatePickerCalendar'
import Months from '../DatePickerMonths'
import Years from '../DatePickerYears'

type CalendarMode = 'days' | 'months' | 'years'

export default function DatePickerContent() {
    const [mode, setMode] = useState<CalendarMode>('days')

    const setYearsMode = () => setMode('years')
    const setMonthsMode = () => setMode('months')
    const setDaysMode = () => setMode('days')

    return (
        <div className="tw-w-72">
            {mode === 'years' && <Years onSelected={setMonthsMode} />}
            {mode === 'months' && <Months onSelected={setDaysMode} onHeaderClick={setYearsMode} />}
            {mode === 'days' && <Calendar onHeaderClick={setMonthsMode} />}
        </div>
    )
}
