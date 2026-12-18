export enum FilterName {
    Period = 'period',
}

export const AllowedFilterValues = {
    [FilterName.Period]: ['30d', '2m', '6m', '1y', 'ytd', 'life'] as const,
}

export type PeriodFilterValue = (typeof AllowedFilterValues)[FilterName.Period][number]

export type Filters = {
    [FilterName.Period]: PeriodFilterValue | string
}
