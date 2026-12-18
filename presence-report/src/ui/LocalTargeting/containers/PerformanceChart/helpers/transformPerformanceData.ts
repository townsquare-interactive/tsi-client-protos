import type { ClientReportingGeo } from '@/ui/LocalTargeting/hooks/useGetLocalTargetingData/mock'
import type { PerformanceEntity } from '../types'
import getCTR from '@/helpers/getCTR/getCTR'
import type { PeriodFilterValue } from '@/helpers/filters/types'
import { groupPerformanceData } from './groupPerformanceData'
import { getPayloadByFilter } from './getPayloadByFilter'
import { filterEntitiesWithinInterval } from '@/ui/LocalTargeting/helpers/filterEntitiesWithinInterval'

export const transformPerformanceData = (data: ClientReportingGeo[], period: PeriodFilterValue): PerformanceEntity[] => {
    const { dates, labelExtractor, groupKeyExtractor } = getPayloadByFilter(period)

    const filteredData = filterEntitiesWithinInterval(data, period)

    // Get total impressions and clicks by date
    const groupped = groupPerformanceData(filteredData, groupKeyExtractor)

    const results = dates.map((date) => {
        const dateAsString = date.toISOString()
        const entity = groupped.get(dateAsString)
        const month = labelExtractor(date)

        if (!entity) {
            return {
                month,
                impressions: 0,
                clicks: 0,
                ctr: 0,
            }
        }

        return {
            month,
            impressions: entity.impressions,
            clicks: entity.clicks,
            ctr: getCTR(entity.clicks, entity.impressions),
        }
    })

    return results
}
