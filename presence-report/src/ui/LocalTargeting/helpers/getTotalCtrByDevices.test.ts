import { describe, it, expect } from 'vitest'
import { getTotalCtrByDevices } from './getTotalCtrByDevices'
import { mockClientReportingDevices } from '../hooks/useGetLocalTargetingData/mock'
import type { ClientReportingDevice } from '../hooks/useGetLocalTargetingData/mock'

describe('getTotalCtrByDevices', () => {
    it('should calculate total CTR from mock devices data', () => {
        const result = getTotalCtrByDevices(mockClientReportingDevices)

        // Total clicks: 1850 + 2100 + 350 + 1250 + 890 = 6440
        // Total impressions: 38542 + 50000 + 12500 + 35714 + 28710 = 165466
        // Expected CTR: (6440 / 165466) ≈ 0.03892 (3.892%)
        const totalClicks = 6440
        const totalImpressions = 165466
        const expectedCtr = totalClicks / totalImpressions

        expect(result).toBeCloseTo(expectedCtr, 5)
    })

    it('should return 0 for empty array', () => {
        const result = getTotalCtrByDevices([])

        expect(result).toBe(0)
    })

    it('should return 0 for non-array input', () => {
        const result = getTotalCtrByDevices(null as any)

        expect(result).toBe(0)
    })

    it('should return 0 when total impressions is 0', () => {
        const devices: ClientReportingDevice[] = [
            {
                ...mockClientReportingDevices[0],
                clicks_30d: 100,
                impressions_30d: 0,
            },
            {
                ...mockClientReportingDevices[1],
                clicks_30d: 50,
                impressions_30d: 0,
            },
        ]

        const result = getTotalCtrByDevices(devices)

        expect(result).toBe(0)
    })

    it('should handle devices with zero clicks', () => {
        const devices: ClientReportingDevice[] = [
            {
                ...mockClientReportingDevices[0],
                clicks_30d: 0,
                impressions_30d: 1000,
            },
            {
                ...mockClientReportingDevices[1],
                clicks_30d: 0,
                impressions_30d: 2000,
            },
        ]

        const result = getTotalCtrByDevices(devices)

        // CTR should be 0 when there are no clicks
        expect(result).toBe(0)
    })

    it('should handle devices with null or undefined clicks and impressions', () => {
        const devices: ClientReportingDevice[] = [
            {
                ...mockClientReportingDevices[0],
                clicks_30d: null as any,
                impressions_30d: 1000,
            },
            {
                ...mockClientReportingDevices[1],
                clicks_30d: undefined as any,
                impressions_30d: undefined as any,
            },
            {
                ...mockClientReportingDevices[2],
                clicks_30d: 100,
                impressions_30d: 10000,
            },
        ]

        const result = getTotalCtrByDevices(devices)

        // Expected: (0 + 0 + 100) / (1000 + 0 + 10000) = 100/11000 ≈ 0.00909 (0.909%)
        expect(result).toBeCloseTo(0.00909, 5)
    })

    it('should calculate total CTR for subset of devices', () => {
        const devices = mockClientReportingDevices.slice(0, 2)
        const result = getTotalCtrByDevices(devices)

        // Expected: (1850 + 2100) / (38542 + 50000) = 3950/88542 ≈ 0.04461 (4.461%)
        expect(result).toBeCloseTo(0.04461, 5)
    })

    it('should handle single device', () => {
        const devices = [mockClientReportingDevices[0]]
        const result = getTotalCtrByDevices(devices)

        // Expected: 1850 / 38542 ≈ 0.048 (4.8%)
        expect(result).toBeCloseTo(0.048, 3)
    })

    it('should calculate CTR correctly with different click/impression ratios', () => {
        const devices: ClientReportingDevice[] = [
            {
                ...mockClientReportingDevices[0],
                clicks_30d: 50,
                impressions_30d: 1000,
            },
            {
                ...mockClientReportingDevices[1],
                clicks_30d: 100,
                impressions_30d: 2000,
            },
        ]

        const result = getTotalCtrByDevices(devices)

        // Expected: (50 + 100) / (1000 + 2000) = 150/3000 = 0.05 (5%)
        expect(result).toBe(0.05)
    })

    it('should handle devices with large numbers', () => {
        const devices: ClientReportingDevice[] = [
            {
                ...mockClientReportingDevices[0],
                clicks_30d: 1000000,
                impressions_30d: 50000000,
            },
            {
                ...mockClientReportingDevices[1],
                clicks_30d: 2000000,
                impressions_30d: 100000000,
            },
        ]

        const result = getTotalCtrByDevices(devices)

        // Expected: (1000000 + 2000000) / (50000000 + 100000000) = 3000000/150000000 = 0.02 (2%)
        expect(result).toBe(0.02)
    })

    it('should calculate CTR correctly and not sum individual CTR percentages', () => {
        // This test ensures we're calculating CTR correctly by aggregating clicks and impressions
        // rather than incorrectly summing individual CTR values
        const devices: ClientReportingDevice[] = [
            {
                ...mockClientReportingDevices[0],
                clicks_30d: 5,
                impressions_30d: 100,
            },
            {
                ...mockClientReportingDevices[1],
                clicks_30d: 1,
                impressions_30d: 50,
            },
        ]

        const result = getTotalCtrByDevices(devices)

        // Correct calculation: (5 + 1) / (100 + 50) = 6/150 = 0.04 (4%)
        // Incorrect calculation would be: 0.05 + 0.02 = 0.07 (7%)
        expect(result).toBe(0.04)
        expect(result).not.toBe(0.07) // Ensure we're not summing individual CTRs
    })

    it('should handle very small CTR values', () => {
        const devices: ClientReportingDevice[] = [
            {
                ...mockClientReportingDevices[0],
                clicks_30d: 1,
                impressions_30d: 100000,
            },
        ]

        const result = getTotalCtrByDevices(devices)

        // Expected: 1 / 100000 = 0.00001 (0.001%)
        expect(result).toBe(0.00001)
    })

    it('should handle very high CTR values', () => {
        const devices: ClientReportingDevice[] = [
            {
                ...mockClientReportingDevices[0],
                clicks_30d: 500,
                impressions_30d: 1000,
            },
        ]

        const result = getTotalCtrByDevices(devices)

        // Expected: 500 / 1000 = 0.5 (50%)
        expect(result).toBe(0.5)
    })
})
