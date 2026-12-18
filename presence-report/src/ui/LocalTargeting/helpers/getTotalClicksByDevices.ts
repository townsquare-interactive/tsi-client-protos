import type { ClientReportingDevice } from '../hooks/useGetLocalTargetingData/mock'

export const getTotalClicksByDevices = (devices: ClientReportingDevice[]) => {
    if (!Array.isArray(devices)) {
        return 0
    }

    return devices.reduce((acc, device) => {
        const value = device.clicks_30d ?? 0
        return acc + value
    }, 0)
}
