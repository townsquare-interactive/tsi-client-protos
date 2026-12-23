import type { DeviceTypes } from '@/ui/LocalTargeting/components/DeviceBreakdown/components/DeviceTable'
import { TARGETING_TABS, type SelectedTargetingTab } from '@/ui/LocalTargeting/contexts/TargetingTypeContext'
import { groupDeviceEntities } from '@/ui/LocalTargeting/helpers/groupDeviceEntities'
import { prepareImpressionEntities } from '@/ui/LocalTargeting/helpers/prepareImpressionEntities'
import type { ClientReportingDevice } from '@/ui/LocalTargeting/hooks/useGetLocalTargetingData/mock'

const colors = [
    { dark: '#30B4CB', light: '#30B4CB' },
    { dark: 'rgb(var(--slate-100))', light: '#0F172A' },
    { dark: '#FCD34D', light: '#FCD34D' },
]

// TODO: Reuse `GroupedDeviceEntity` type from `groupDeviceEntities` helper
export const transformDeviceData = (data: ClientReportingDevice[], targetingType: SelectedTargetingTab): DeviceTypes[] => {
    const filteredData = data.filter((item) => {
        if (targetingType === TARGETING_TABS.GEOTARGETING) {
            return item.tactic === 'Local'
        }

        if (targetingType === TARGETING_TABS.RETARGETING) {
            return item.tactic === 'RTG'
        }

        return false
    })

    const groupedData = groupDeviceEntities(filteredData)
    const prepared = prepareImpressionEntities(groupedData)

    const transformedData: DeviceTypes[] = prepared.map((entity, index) => {
        return {
            deviceType: entity.device,
            impressions: entity.impressions,
            clicks: entity.clicks,
            ctr: entity.ctr,
            previous_impressions: entity.impressions,
            color: colors[Math.min(index, colors.length - 1)],
            change: 'no-change',
        }
    })

    // TODO: Uncomment this when backend will return data
    // transformedData.forEach((item) => {
    //     item.change = determineChangeType({
    //         impressions: item.impressions,
    //         previous_impressions: item.previous_impressions,
    //     })
    // })

    return transformedData
}
