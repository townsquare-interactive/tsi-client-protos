import type { ClientReportingDevice } from '../hooks/useGetLocalTargetingData/mock'

export const getTotalImpressionsByDevices = (devices: ClientReportingDevice[]) => {
    if (!Array.isArray(devices)) {
        return 0
    }

    return devices.reduce((acc, device) => {
        const value = device.impressions_30d ?? 0
        return acc + value
    }, 0)
}
