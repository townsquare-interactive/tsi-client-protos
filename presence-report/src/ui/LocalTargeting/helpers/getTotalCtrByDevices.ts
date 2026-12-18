import getCTR from '@/helpers/getCTR'
import type { ClientReportingDevice } from '../hooks/useGetLocalTargetingData/mock'
import { getTotalClicksByDevices } from './getTotalClicksByDevices'
import { getTotalImpressionsByDevices } from './getTotalImpressionsByDevices'

export const getTotalCtrByDevices = (devices: ClientReportingDevice[]) => {
    if (!Array.isArray(devices)) {
        return 0
    }

    const totalClicks = getTotalClicksByDevices(devices)
    const totalImpressions = getTotalImpressionsByDevices(devices)
    const ctr = getCTR(totalClicks, totalImpressions)

    return ctr
}
