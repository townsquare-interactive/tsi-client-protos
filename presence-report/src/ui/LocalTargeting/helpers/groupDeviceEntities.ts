import getCTR from '@/helpers/getCTR'
import type { ClientReportingDevice } from '../hooks/useGetLocalTargetingData/mock'

type GroupedDeviceEntity = {
    impressions: number
    clicks: number
    ctr: number
    device: string
}

type GroupedMapEntity = {
    impressions: number
    clicks: number
}

export const groupDeviceEntities = (devices: ClientReportingDevice[]): GroupedDeviceEntity[] => {
    if (!Array.isArray(devices) || devices.length === 0) {
        return []
    }

    const groupedMap = new Map<string, GroupedMapEntity>()

    for (const device of devices) {
        const key = device.device

        // Create new entry for this device type
        if (!groupedMap.has(key)) {
            groupedMap.set(key, {
                impressions: 0,
                clicks: 0,
            })
        }

        const entity = groupedMap.get(key)!

        entity.impressions += device.impressions_30d
        entity.clicks += device.clicks_30d
    }

    const entries = Array.from(groupedMap.entries())
    const results = entries.map(([key, entity]) => ({
        device: key,
        impressions: entity.impressions,
        clicks: entity.clicks,
        ctr: getCTR(entity.clicks, entity.impressions),
    }))

    return results
}
