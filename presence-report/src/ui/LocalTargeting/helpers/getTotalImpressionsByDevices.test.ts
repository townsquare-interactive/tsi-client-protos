import { describe, it, expect } from 'vitest'
import { getTotalImpressionsByDevices } from './getTotalImpressionsByDevices'
import { mockClientReportingDevices } from '../hooks/useGetLocalTargetingData/mock'
import type { ClientReportingDevice } from '../hooks/useGetLocalTargetingData/mock'

describe('getTotalImpressionsByDevices', () => {
    it('should calculate total impressions from mock devices data', () => {
        const result = getTotalImpressionsByDevices(mockClientReportingDevices)

        // Expected: sum of all impressions_30d from mock data
        expect(result).toBe(mockClientReportingDevices.reduce((acc, device) => acc + (device.impressions_30d ?? 0), 0))
    })

    it('should return 0 for empty array', () => {
        const result = getTotalImpressionsByDevices([])

        expect(result).toBe(0)
    })

    it('should return 0 for non-array input', () => {
        const result = getTotalImpressionsByDevices(null as any)

        expect(result).toBe(0)
    })

    it('should handle devices with zero impressions', () => {
        const devices: ClientReportingDevice[] = [
            {
                ...mockClientReportingDevices[0],
                impressions_30d: 0,
            },
            {
                ...mockClientReportingDevices[1],
                impressions_30d: 0,
            },
        ]

        const result = getTotalImpressionsByDevices(devices)

        expect(result).toBe(0)
    })

    it('should handle devices with null or undefined impressions', () => {
        const devices: ClientReportingDevice[] = [
            {
                ...mockClientReportingDevices[0],
                impressions_30d: null as any,
            },
            {
                ...mockClientReportingDevices[1],
                impressions_30d: undefined,
            },
            {
                ...mockClientReportingDevices[2],
                impressions_30d: 100,
            },
        ]

        const result = getTotalImpressionsByDevices(devices)

        expect(result).toBe(100)
    })

    it('should calculate total impressions for subset of devices', () => {
        const devices = mockClientReportingDevices.slice(0, 2)
        const result = getTotalImpressionsByDevices(devices)

        // Expected: sum of first 2 devices impressions
        expect(result).toBe(devices.reduce((acc, device) => acc + (device.impressions_30d ?? 0), 0))
    })

    it('should handle single device', () => {
        const devices = [mockClientReportingDevices[0]]
        const result = getTotalImpressionsByDevices(devices)

        expect(result).toBe(mockClientReportingDevices[0].impressions_30d ?? 0)
    })

    it('should handle devices with large impression numbers', () => {
        const devices: ClientReportingDevice[] = [
            {
                ...mockClientReportingDevices[0],
                impressions_30d: 1000000,
            },
            {
                ...mockClientReportingDevices[1],
                impressions_30d: 2000000,
            },
        ]

        const result = getTotalImpressionsByDevices(devices)

        expect(result).toBe(3000000)
    })
})
