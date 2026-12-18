import type { ClientReportingDevice } from '../hooks/useGetLocalTargetingData/mock'
import { getTotalClicksByDevices } from './getTotalClicksByDevices'
import { getTotalCtrByDevices } from './getTotalCtrByDevices'
import { getTotalImpressionsByDevices } from './getTotalImpressionsByDevices'

type DeviceType = 'desktop' | 'mobile' | 'all'

export const filterDevicesByType = (devices: ClientReportingDevice[], matches: string[]) => {
    return devices.filter((entity) => {
        const hasMatch = matches.some((match) => {
            const query = match.toLowerCase()
            const device = entity.device.toLowerCase()
            const hasMatch = device.includes(query)

            return hasMatch
        })

        return hasMatch
    })
}

export const getSummary = (devices: ClientReportingDevice[], deviceType: DeviceType) => {
    let data = devices

    if (deviceType === 'desktop') {
        data = filterDevicesByType(devices, ['Desktop', 'Laptop', 'PC'])
    }

    if (deviceType === 'mobile') {
        data = filterDevicesByType(devices, ['Tablet', 'Mobile', 'Set Top Box', 'TV', 'Game Console'])
    }

    return {
        clicks: getTotalClicksByDevices(data),
        impressions: getTotalImpressionsByDevices(data),
        ctr: getTotalCtrByDevices(data),
    }
}
