import isValidDate from '@/helpers/isValidDate'
import { type PeriodFilterValue, type Filters, FilterName, AllowedFilterValues } from './types'

export const defaultFilterState: Filters = {
    [FilterName.Period]: '30d',
}

// Allowed predefined date (like `30d`, `2m`, `1y`)
export const isAllowedPeriod = (value: string) => {
    return AllowedFilterValues[FilterName.Period].includes(value as PeriodFilterValue)
}

// Allowed date range (like `Y-m-d:Y-m-d`)
const isAllowedDateRangePeriod = (value: string) => {
    const [startDate, endDate] = value.split(':')

    return startDate && endDate && isValidDate(startDate) && isValidDate(endDate)
}

/**
 * You can find more context about parsing logic and implementation in Slack thread
 * https://tsmproducts.slack.com/archives/C067SJSDPJR/p1702915517457429
 */
const parsePeriodFilter = (filters: Partial<Filters>) => {
    const value = filters[FilterName.Period] ?? ''

    if (isAllowedPeriod(value)) {
        return value
    }

    if (isAllowedDateRangePeriod(value)) {
        return value
    }

    return defaultFilterState[FilterName.Period]
}

export const parseFilters = (params: Partial<Filters>) => {
    return {
        [FilterName.Period]: parsePeriodFilter(params),
    }
}
