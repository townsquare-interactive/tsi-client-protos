import { describe, it, expect } from 'vitest'
import { getTotalClicksByDevices } from './getTotalClicksByDevices'
import { mockClientReportingDevices } from '../hooks/useGetLocalTargetingData/mock'
import type { ClientReportingDevice } from '../hooks/useGetLocalTargetingData/mock'

describe('getTotalClicksByDevices', () => {
    it('should calculate total clicks from mock devices data', () => {
        const result = getTotalClicksByDevices(mockClientReportingDevices)

        // Expected: 1850 + 2100 + 350 + 1250 + 890 = 6440
        expect(result).toBe(6440)
    })

    it('should return 0 for empty array', () => {
        const result = getTotalClicksByDevices([])

        expect(result).toBe(0)
    })

    it('should return 0 for non-array input', () => {
        const result = getTotalClicksByDevices(null as any)

        expect(result).toBe(0)
    })

    it('should handle devices with zero clicks', () => {
        const devices: ClientReportingDevice[] = [
            {
                ...mockClientReportingDevices[0],
                clicks_30d: 0,
            },
            {
                ...mockClientReportingDevices[1],
                clicks_30d: 0,
            },
        ]

        const result = getTotalClicksByDevices(devices)

        expect(result).toBe(0)
    })

    it('should handle devices with null or undefined clicks', () => {
        const devices: ClientReportingDevice[] = [
            {
                ...mockClientReportingDevices[0],
                clicks_30d: null as any,
            },
            {
                ...mockClientReportingDevices[1],
                clicks_30d: undefined,
            },
            {
                ...mockClientReportingDevices[2],
                clicks_30d: 100,
            },
        ]

        const result = getTotalClicksByDevices(devices)

        expect(result).toBe(100)
    })

    it('should calculate total clicks for subset of devices', () => {
        const devices = mockClientReportingDevices.slice(0, 2)
        const result = getTotalClicksByDevices(devices)

        // Expected: 1850 + 2100 = 3950
        expect(result).toBe(3950)
    })

    it('should handle single device', () => {
        const devices = [mockClientReportingDevices[0]]
        const result = getTotalClicksByDevices(devices)

        expect(result).toBe(1850)
    })

    it('should handle devices with large click numbers', () => {
        const devices: ClientReportingDevice[] = [
            {
                ...mockClientReportingDevices[0],
                clicks_30d: 1000000,
            },
            {
                ...mockClientReportingDevices[1],
                clicks_30d: 2000000,
            },
        ]

        const result = getTotalClicksByDevices(devices)

        expect(result).toBe(3000000)
    })
})
