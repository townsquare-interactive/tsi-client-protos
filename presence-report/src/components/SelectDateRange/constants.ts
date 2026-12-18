import type { PeriodFilterValue } from '@/helpers/filters/types'

interface DateRangeEntity {
    value: PeriodFilterValue
    labelByDevice: {
        mobile: string
        desktop: string
    }
}

export const dateRangeEntities: DateRangeEntity[] = [
    { value: '30d', labelByDevice: { mobile: '30 Days', desktop: '30d' } },
    { value: '2m', labelByDevice: { mobile: '2 Month', desktop: '2m' } },
    { value: '6m', labelByDevice: { mobile: '6 Month', desktop: '6m' } },
    { value: 'ytd', labelByDevice: { mobile: 'Year To Date', desktop: 'YTD' } },
    { value: '1y', labelByDevice: { mobile: '1 Year', desktop: '1y' } },
    { value: 'life', labelByDevice: { mobile: 'Life', desktop: 'Life' } },
]
