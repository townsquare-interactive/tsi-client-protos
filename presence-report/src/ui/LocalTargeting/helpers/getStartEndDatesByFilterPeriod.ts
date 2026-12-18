import type { PeriodFilterValue } from '@/helpers/filters/types'
import { endOfDay, startOfDay, startOfMonth, subDays, subMonths } from 'date-fns'

export const getStartEndDatesByFilterPeriod = (period: PeriodFilterValue) => {
    let startDate: Date
    let endDate: Date

    if (period === '30d') {
        endDate = endOfDay(new Date())
        startDate = subDays(startOfDay(endDate), 30)
    } else if (period === '6m') {
        endDate = startOfMonth(new Date())
        startDate = subMonths(endDate, 6)
    } else {
        throw new Error(`Unsupported period: ${period}`)
    }

    return {
        start: startDate,
        end: endDate,
    }
}
