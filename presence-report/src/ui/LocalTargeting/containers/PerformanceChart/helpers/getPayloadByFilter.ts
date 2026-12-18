import type { PeriodFilterValue } from '@/helpers/filters/types'
import { getStartEndDatesByFilterPeriod } from '@/ui/LocalTargeting/helpers/getStartEndDatesByFilterPeriod'
import { eachDayOfInterval, eachMonthOfInterval, format, isSameYear, startOfDay, startOfMonth } from 'date-fns'

export const getPayloadByFilter = (period: PeriodFilterValue) => {
    const now = new Date()
    const datesByPeriod = getStartEndDatesByFilterPeriod(period)

    let labelExtractor: (date: Date) => string
    let groupKeyExtractor: (date: Date) => Date
    let dates: Date[] = []

    if (period === '30d') {
        groupKeyExtractor = (date: Date) => startOfDay(date)
        labelExtractor = (date: Date) => {
            if (isSameYear(date, now)) {
                return format(date, 'MMM d')
            }

            return format(date, 'MMM d, yyyy')
        }

        dates = eachDayOfInterval({
            start: datesByPeriod.start,
            end: datesByPeriod.end,
        })
    } else if (period === '6m') {
        groupKeyExtractor = (date: Date) => startOfMonth(date)
        labelExtractor = (date: Date) => format(date, 'MMM yyyy')

        dates = eachMonthOfInterval({
            start: datesByPeriod.start,
            end: datesByPeriod.end,
        })
    } else {
        throw new Error(`Unsupported period: ${period}`)
    }

    return {
        dates,
        labelExtractor,
        groupKeyExtractor,
    }
}
