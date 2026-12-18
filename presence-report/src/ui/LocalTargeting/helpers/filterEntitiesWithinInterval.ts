import type { PeriodFilterValue } from '@/helpers/filters/types'
import { isWithinInterval } from 'date-fns'
import { getStartEndDatesByFilterPeriod } from './getStartEndDatesByFilterPeriod'

interface BaseEntity {
    day: string
}

export function filterEntitiesWithinInterval<Data extends BaseEntity>(data: Data[], period: PeriodFilterValue): Data[] {
    const dates = getStartEndDatesByFilterPeriod(period)

    return data.filter((item) => {
        if (!item.day) {
            return false
        }

        return isWithinInterval(new Date(item.day), {
            start: dates.start,
            end: dates.end,
        })
    })
}
