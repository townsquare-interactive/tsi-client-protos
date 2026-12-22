import { isAllowedPeriod } from '@/helpers/filters/parseFilters'
import type { PeriodFilterValue } from '@/helpers/filters/types'

/** Prototype: when a page offers only some periods, an unoffered one (like the default "30d") falls back to the first. Custom ranges pass through. */
export const resolvePeriod = (period: string, periods?: PeriodFilterValue[]) =>
    periods && isAllowedPeriod(period) && !periods.includes(period as PeriodFilterValue) ? periods[0] : period
