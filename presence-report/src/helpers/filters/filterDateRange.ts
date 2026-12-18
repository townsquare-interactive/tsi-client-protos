import isValidDate from '@/helpers/isValidDate'
import normalizeDate from '@/helpers/normalizers/normalizeDate'

const DATES_SEPARATOR = ':'
const JOINER = '-'

// date format YYYY-m-d (like 2023-1-1)
export const parseFilterDateRange = (date: string) => {
    const datesAsString = date.split(DATES_SEPARATOR)
    const validDates = datesAsString.filter(isValidDate)
    const dates = validDates.map((date) => {
        const chunks = date.split('-')
        const [year, month, day] = chunks.map((chunk) => parseInt(chunk, 10))

        return new Date(year, month - 1, day)
    })

    return dates
}

export const formatToFilterDateRange = (dates: Date[]) => {
    const formatted = dates.map((d) => {
        const normalized = normalizeDate(d, {
            month: '2-digit',
            day: '2-digit',
            year: 'numeric',
        })
        const [month, day, year] = normalized.split('/')
        const joined = [year, month, day].join(JOINER)

        return joined
    })

    return formatted.join(DATES_SEPARATOR)
}
