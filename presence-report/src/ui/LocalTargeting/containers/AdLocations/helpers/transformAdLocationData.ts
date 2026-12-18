import type { PeriodFilterValue } from '@/helpers/filters/types'
import type { AdLocationsData } from '@/ui/LocalTargeting/components/AdLocations/components/AdTable'
import { mockedApiData } from '@/ui/LocalTargeting/data/mockedLocalTargetingData'
import { filterEntitiesWithinInterval } from '@/ui/LocalTargeting/helpers/filterEntitiesWithinInterval'
import { prepareImpressionEntities } from '@/ui/LocalTargeting/helpers/prepareImpressionEntities'
import type { ClientReportingGeo } from '@/ui/LocalTargeting/hooks/useGetLocalTargetingData/mock'
import { groupGeoEntities } from '@/ui/LocalTargeting/helpers/groupGeoEntities'
import { TARGETING_TABS, type SelectedTargetingTab } from '@/ui/LocalTargeting/contexts/TargetingTypeContext'

export function transformAdLocationData(data: ClientReportingGeo[], targetingType: SelectedTargetingTab, period: PeriodFilterValue): AdLocationsData[] {
    const entities = data.filter((item) => {
        if (targetingType === TARGETING_TABS.GEOTARGETING) {
            return item.tactic === 'Local'
        }

        if (targetingType === TARGETING_TABS.RETARGETING) {
            return item.tactic === 'RTG'
        }

        return false
    })
    const filteredData = filterEntitiesWithinInterval(entities, period)
    const groupped = groupGeoEntities(filteredData)
    const prepared = prepareImpressionEntities(groupped)
    const parts = prepared.slice(0, 10)

    const response: AdLocationsData[] = parts.map((item, index) => {
        const mocked = mockedApiData.adLocations[index % mockedApiData.adLocations.length]

        return {
            region_name: item.state,
            city_name: item.city,
            impressions: item.impressions,
            clicks: item.clicks,

            // TODO: We don't have coords
            lat: mocked.lat,
            lon: mocked.lon,
        }
    })

    return response
}
