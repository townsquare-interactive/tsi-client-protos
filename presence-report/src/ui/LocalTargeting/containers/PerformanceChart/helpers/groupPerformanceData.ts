import type { ClientReportingGeo } from '@/ui/LocalTargeting/hooks/useGetLocalTargetingData/mock'

type GroupedMapPerformanceEntity = {
    impressions: number
    clicks: number
}

export const groupPerformanceData = (data: ClientReportingGeo[], groupKeyExtractor: (date: Date) => Date) => {
    const map = new Map<string, GroupedMapPerformanceEntity>()

    data.forEach((item) => {
        const date = groupKeyExtractor(new Date(item.day))
        const dateAsString = date.toISOString()

        if (!map.has(dateAsString)) {
            map.set(dateAsString, {
                impressions: 0,
                clicks: 0,
            })
        }

        const entity = map.get(dateAsString)!

        entity.impressions += item.impressions
        entity.clicks += item.geo_clicks
    })

    return map
}
