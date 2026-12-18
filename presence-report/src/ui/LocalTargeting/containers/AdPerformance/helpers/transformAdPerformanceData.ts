import type { AdPerformance } from '@/ui/LocalTargeting/components/AdPerformance/components/AdPerformanceTable/types'
import type { ClientReportingCampaign } from '@/ui/LocalTargeting/hooks/useGetLocalTargetingData/mock'
import { TARGETING_TABS, type SelectedTargetingTab } from '@/ui/LocalTargeting/contexts/TargetingTypeContext'
import getCTR from '@/helpers/getCTR'
import { prepareImpressionEntities } from '@/ui/LocalTargeting/helpers/prepareImpressionEntities'

export const transformAdPerformanceData = (data: ClientReportingCampaign[], targetingType: SelectedTargetingTab): AdPerformance[] => {
    // TODO: Uncomment this when backend will all required data
    return []

    const entities = data.filter((item) => {
        if (targetingType === TARGETING_TABS.GEOTARGETING) {
            return item.tactic === 'Local'
        }

        if (targetingType === TARGETING_TABS.RETARGETING) {
            return item.tactic === 'RTG'
        }

        return false
    })

    const changes: AdPerformance[] = entities.map((item) => {
        return {
            impressions: item.impressions_30d,
            clicks: item.clicks_30d,
            ctr: getCTR(item.clicks_30d, item.impressions_30d),
            previous_impressions: item.impressions_30d,
            change: 'no-change',
            adType: 'Leaderboard',
        }
    })

    const prepared = prepareImpressionEntities(changes)

    return prepared
}
