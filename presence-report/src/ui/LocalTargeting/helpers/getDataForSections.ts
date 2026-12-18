import { transformAdLocationData } from '../containers/AdLocations/helpers/transformAdLocationData'
import { transformAdPerformanceData } from '../containers/AdPerformance/helpers/transformAdPerformanceData'
import { transformDeviceData } from '../containers/DeviceBreakdown/helpers/transformDeviceData'
import type { SelectedTargetingTab } from '../contexts/TargetingTypeContext'
import type { ClientReportingCampaign, ClientReportingDevice, ClientReportingGeo } from '../hooks/useGetLocalTargetingData/mock'

type Payload = {
    device: ClientReportingDevice[]
    geo: ClientReportingGeo[]
    campaign: ClientReportingCampaign[]
    targetingType: SelectedTargetingTab
}

export const getDataForSections = (payload: Payload) => {
    const { device, geo, campaign, targetingType } = payload

    const deviceBreakdown = transformDeviceData(device, targetingType)
    const adLocations = transformAdLocationData(geo, targetingType, '30d')
    const adPerformance = transformAdPerformanceData(campaign, targetingType)

    const data = {
        deviceBreakdown,
        adLocations,
        adPerformance,
    }

    const isFilled = Object.values(data).some((data) => data.length > 0)

    return {
        data,
        isFilled,
    }
}
