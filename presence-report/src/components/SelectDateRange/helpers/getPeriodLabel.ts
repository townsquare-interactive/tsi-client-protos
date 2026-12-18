import { isAllowedPeriod } from '@/helpers/filters/parseFilters'
import { dateRangeEntities } from '../constants'
import { parseFilterDateRange } from '@/helpers/filters/filterDateRange'
import normalizeDate from '@/helpers/normalizers/normalizeDate'

export const getPeriodLabel = (value: string) => {
    if (isAllowedPeriod(value)) {
        const entity = dateRangeEntities.find((entity) => entity.value === value)!
        const label = entity.labelByDevice.mobile

        return label
    }

    const dates = parseFilterDateRange(value)
    const normalizedDates = dates.map((date) => normalizeDate(date))

    return normalizedDates.join(' - ')
}
