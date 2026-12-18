import { describe, it, expect } from 'vitest'
import { getSummary, filterDevicesByType } from './getSummary'
import type { ClientReportingDevice } from '../hooks/useGetLocalTargetingData/mock'

describe('getSummary', () => {
    describe('Device Type: all', () => {
        it('should return summary for all devices', () => {
            const devices: ClientReportingDevice[] = [
                {
                    id: '1',
                    device: 'Mobile',
                    impressions_30d: 1000,
                    clicks_30d: 50,
                    ctr_30d: 0.05,
                    tactic: 'Local',
                },
                {
                    id: '2',
                    device: 'Desktop',
                    impressions_30d: 2000,
                    clicks_30d: 100,
                    ctr_30d: 0.05,
                    tactic: 'Local',
                },
                {
                    id: '3',
                    device: 'Tablet',
                    impressions_30d: 500,
                    clicks_30d: 25,
                    ctr_30d: 0.05,
                    tactic: 'Local',
                },
            ]

            const result = getSummary(devices, 'all')

            expect(result.impressions).toBe(3500) // 1000 + 2000 + 500
            expect(result.clicks).toBe(175) // 50 + 100 + 25
            expect(result.ctr).toBe(175 / 3500)
        })

        it('should include all device types when deviceType is all', () => {
            const devices: ClientReportingDevice[] = [
                {
                    id: '1',
                    device: 'Mobile',
                    impressions_30d: 1000,
                    clicks_30d: 50,
                    ctr_30d: 0.05,
                    tactic: 'Local',
                },
                {
                    id: '2',
                    device: 'Desktop',
                    impressions_30d: 2000,
                    clicks_30d: 100,
                    ctr_30d: 0.05,
                    tactic: 'Local',
                },
                {
                    id: '3',
                    device: 'Laptop',
                    impressions_30d: 500,
                    clicks_30d: 25,
                    ctr_30d: 0.05,
                    tactic: 'Local',
                },
                {
                    id: '4',
                    device: 'Tablet',
                    impressions_30d: 300,
                    clicks_30d: 15,
                    ctr_30d: 0.05,
                    tactic: 'Local',
                },
            ]

            const result = getSummary(devices, 'all')

            expect(result.impressions).toBe(3800)
            expect(result.clicks).toBe(190)
        })
    })

    describe('Device Type: desktop', () => {
        it('should filter and return summary for desktop devices only', () => {
            const devices: ClientReportingDevice[] = [
                {
                    id: '1',
                    device: 'Desktop',
                    impressions_30d: 2000,
                    clicks_30d: 100,
                    ctr_30d: 0.05,
                    tactic: 'Local',
                },
                {
                    id: '2',
                    device: 'Mobile',
                    impressions_30d: 1000,
                    clicks_30d: 50,
                    ctr_30d: 0.05,
                    tactic: 'Local',
                },
                {
                    id: '3',
                    device: 'Laptop',
                    impressions_30d: 500,
                    clicks_30d: 25,
                    ctr_30d: 0.05,
                    tactic: 'Local',
                },
            ]

            const result = getSummary(devices, 'desktop')

            expect(result.impressions).toBe(2500) // 2000 + 500 (Desktop + Laptop)
            expect(result.clicks).toBe(125) // 100 + 25
            expect(result.ctr).toBe(125 / 2500)
        })

        it('should include Desktop, Laptop, and PC devices', () => {
            const devices: ClientReportingDevice[] = [
                {
                    id: '1',
                    device: 'Desktop',
                    impressions_30d: 1000,
                    clicks_30d: 50,
                    ctr_30d: 0.05,
                    tactic: 'Local',
                },
                {
                    id: '2',
                    device: 'Laptop',
                    impressions_30d: 2000,
                    clicks_30d: 100,
                    ctr_30d: 0.05,
                    tactic: 'Local',
                },
                {
                    id: '3',
                    device: 'PC',
                    impressions_30d: 500,
                    clicks_30d: 25,
                    ctr_30d: 0.05,
                    tactic: 'Local',
                },
                {
                    id: '4',
                    device: 'Mobile',
                    impressions_30d: 300,
                    clicks_30d: 15,
                    ctr_30d: 0.05,
                    tactic: 'Local',
                },
            ]

            const result = getSummary(devices, 'desktop')

            expect(result.impressions).toBe(3500) // 1000 + 2000 + 500
            expect(result.clicks).toBe(175) // 50 + 100 + 25
        })

        it('should exclude mobile devices when deviceType is desktop', () => {
            const devices: ClientReportingDevice[] = [
                {
                    id: '1',
                    device: 'Desktop',
                    impressions_30d: 2000,
                    clicks_30d: 100,
                    ctr_30d: 0.05,
                    tactic: 'Local',
                },
                {
                    id: '2',
                    device: 'Mobile',
                    impressions_30d: 1000,
                    clicks_30d: 50,
                    ctr_30d: 0.05,
                    tactic: 'Local',
                },
                {
                    id: '3',
                    device: 'Tablet',
                    impressions_30d: 500,
                    clicks_30d: 25,
                    ctr_30d: 0.05,
                    tactic: 'Local',
                },
            ]

            const result = getSummary(devices, 'desktop')

            expect(result.impressions).toBe(2000) // Only Desktop
            expect(result.clicks).toBe(100)
        })
    })

    describe('Device Type: mobile', () => {
        it('should filter and return summary for mobile devices only', () => {
            const devices: ClientReportingDevice[] = [
                {
                    id: '1',
                    device: 'Mobile',
                    impressions_30d: 1000,
                    clicks_30d: 50,
                    ctr_30d: 0.05,
                    tactic: 'Local',
                },
                {
                    id: '2',
                    device: 'Desktop',
                    impressions_30d: 2000,
                    clicks_30d: 100,
                    ctr_30d: 0.05,
                    tactic: 'Local',
                },
                {
                    id: '3',
                    device: 'Tablet',
                    impressions_30d: 500,
                    clicks_30d: 25,
                    ctr_30d: 0.05,
                    tactic: 'Local',
                },
            ]

            const result = getSummary(devices, 'mobile')

            expect(result.impressions).toBe(1500) // 1000 + 500 (Mobile + Tablet)
            expect(result.clicks).toBe(75) // 50 + 25
            expect(result.ctr).toBe(75 / 1500)
        })

        it('should include Tablet, Mobile, Set Top Box, TV, and Game Console devices', () => {
            const devices: ClientReportingDevice[] = [
                {
                    id: '1',
                    device: 'Mobile',
                    impressions_30d: 1000,
                    clicks_30d: 50,
                    ctr_30d: 0.05,
                    tactic: 'Local',
                },
                {
                    id: '2',
                    device: 'Tablet',
                    impressions_30d: 2000,
                    clicks_30d: 100,
                    ctr_30d: 0.05,
                    tactic: 'Local',
                },
                {
                    id: '3',
                    device: 'Set Top Box',
                    impressions_30d: 500,
                    clicks_30d: 25,
                    ctr_30d: 0.05,
                    tactic: 'Local',
                },
                {
                    id: '4',
                    device: 'TV',
                    impressions_30d: 300,
                    clicks_30d: 15,
                    ctr_30d: 0.05,
                    tactic: 'Local',
                },
                {
                    id: '5',
                    device: 'Game Console',
                    impressions_30d: 200,
                    clicks_30d: 10,
                    ctr_30d: 0.05,
                    tactic: 'Local',
                },
                {
                    id: '6',
                    device: 'Desktop',
                    impressions_30d: 4000,
                    clicks_30d: 200,
                    ctr_30d: 0.05,
                    tactic: 'Local',
                },
            ]

            const result = getSummary(devices, 'mobile')

            expect(result.impressions).toBe(4000) // 1000 + 2000 + 500 + 300 + 200
            expect(result.clicks).toBe(200) // 50 + 100 + 25 + 15 + 10
        })

        it('should exclude desktop devices when deviceType is mobile', () => {
            const devices: ClientReportingDevice[] = [
                {
                    id: '1',
                    device: 'Mobile',
                    impressions_30d: 1000,
                    clicks_30d: 50,
                    ctr_30d: 0.05,
                    tactic: 'Local',
                },
                {
                    id: '2',
                    device: 'Desktop',
                    impressions_30d: 2000,
                    clicks_30d: 100,
                    ctr_30d: 0.05,
                    tactic: 'Local',
                },
                {
                    id: '3',
                    device: 'Laptop',
                    impressions_30d: 500,
                    clicks_30d: 25,
                    ctr_30d: 0.05,
                    tactic: 'Local',
                },
            ]

            const result = getSummary(devices, 'mobile')

            expect(result.impressions).toBe(1000) // Only Mobile
            expect(result.clicks).toBe(50)
        })
    })

    describe('CTR Calculation', () => {
        it('should calculate CTR correctly', () => {
            const devices: ClientReportingDevice[] = [
                {
                    id: '1',
                    device: 'Mobile',
                    impressions_30d: 1000,
                    clicks_30d: 50,
                    ctr_30d: 0.05,
                    tactic: 'Local',
                },
                {
                    id: '2',
                    device: 'Desktop',
                    impressions_30d: 2000,
                    clicks_30d: 100,
                    ctr_30d: 0.05,
                    tactic: 'Local',
                },
            ]

            const result = getSummary(devices, 'all')

            expect(result.ctr).toBe(150 / 3000) // clicks / impressions
        })

        it('should return 0 CTR when impressions are 0', () => {
            const devices: ClientReportingDevice[] = [
                {
                    id: '1',
                    device: 'Mobile',
                    impressions_30d: 0,
                    clicks_30d: 0,
                    ctr_30d: 0,
                    tactic: 'Local',
                },
            ]

            const result = getSummary(devices, 'all')

            expect(result.ctr).toBe(0)
        })
    })

    describe('Edge Cases', () => {
        it('should return zeros for empty array', () => {
            const result = getSummary([], 'all')

            expect(result.impressions).toBe(0)
            expect(result.clicks).toBe(0)
            expect(result.ctr).toBe(0)
        })

        it('should handle devices with zero values', () => {
            const devices: ClientReportingDevice[] = [
                {
                    id: '1',
                    device: 'Mobile',
                    impressions_30d: 0,
                    clicks_30d: 0,
                    ctr_30d: 0,
                    tactic: 'Local',
                },
                {
                    id: '2',
                    device: 'Desktop',
                    impressions_30d: 1000,
                    clicks_30d: 50,
                    ctr_30d: 0.05,
                    tactic: 'Local',
                },
            ]

            const result = getSummary(devices, 'all')

            expect(result.impressions).toBe(1000)
            expect(result.clicks).toBe(50)
            expect(result.ctr).toBe(50 / 1000)
        })

        it('should handle case-insensitive device matching', () => {
            const devices: ClientReportingDevice[] = [
                {
                    id: '1',
                    device: 'DESKTOP',
                    impressions_30d: 1000,
                    clicks_30d: 50,
                    ctr_30d: 0.05,
                    tactic: 'Local',
                },
                {
                    id: '2',
                    device: 'desktop',
                    impressions_30d: 2000,
                    clicks_30d: 100,
                    ctr_30d: 0.05,
                    tactic: 'Local',
                },
                {
                    id: '3',
                    device: 'Mobile',
                    impressions_30d: 500,
                    clicks_30d: 25,
                    ctr_30d: 0.05,
                    tactic: 'Local',
                },
            ]

            const result = getSummary(devices, 'desktop')

            expect(result.impressions).toBe(3000) // Both DESKTOP and desktop should match
            expect(result.clicks).toBe(150)
        })

        it('should handle partial device name matches', () => {
            const devices: ClientReportingDevice[] = [
                {
                    id: '1',
                    device: 'Mobile Phone',
                    impressions_30d: 1000,
                    clicks_30d: 50,
                    ctr_30d: 0.05,
                    tactic: 'Local',
                },
                {
                    id: '2',
                    device: 'Desktop Computer',
                    impressions_30d: 2000,
                    clicks_30d: 100,
                    ctr_30d: 0.05,
                    tactic: 'Local',
                },
            ]

            const mobileResult = getSummary(devices, 'mobile')
            expect(mobileResult.impressions).toBe(1000)

            const desktopResult = getSummary(devices, 'desktop')
            expect(desktopResult.impressions).toBe(2000)
        })
    })

    describe('Return Structure', () => {
        it('should return correct structure with clicks, impressions, and ctr', () => {
            const devices: ClientReportingDevice[] = [
                {
                    id: '1',
                    device: 'Mobile',
                    impressions_30d: 1000,
                    clicks_30d: 50,
                    ctr_30d: 0.05,
                    tactic: 'Local',
                },
            ]

            const result = getSummary(devices, 'all')

            expect(result).toHaveProperty('clicks')
            expect(result).toHaveProperty('impressions')
            expect(result).toHaveProperty('ctr')
            expect(typeof result.clicks).toBe('number')
            expect(typeof result.impressions).toBe('number')
            expect(typeof result.ctr).toBe('number')
        })
    })
})

describe('filterDevicesByType', () => {
    it('should filter devices by matching device names', () => {
        const devices: ClientReportingDevice[] = [
            {
                id: '1',
                device: 'Desktop',
                impressions_30d: 1000,
                clicks_30d: 50,
                ctr_30d: 0.05,
                tactic: 'Local',
            },
            {
                id: '2',
                device: 'Mobile',
                impressions_30d: 2000,
                clicks_30d: 100,
                ctr_30d: 0.05,
                tactic: 'Local',
            },
            {
                id: '3',
                device: 'Laptop',
                impressions_30d: 500,
                clicks_30d: 25,
                ctr_30d: 0.05,
                tactic: 'Local',
            },
        ]

        const result = filterDevicesByType(devices, ['Desktop', 'Laptop'])

        expect(result).toHaveLength(2)
        expect(result[0].device).toBe('Desktop')
        expect(result[1].device).toBe('Laptop')
    })

    it('should return empty array when no devices match', () => {
        const devices: ClientReportingDevice[] = [
            {
                id: '1',
                device: 'Mobile',
                impressions_30d: 1000,
                clicks_30d: 50,
                ctr_30d: 0.05,
                tactic: 'Local',
            },
            {
                id: '2',
                device: 'Tablet',
                impressions_30d: 2000,
                clicks_30d: 100,
                ctr_30d: 0.05,
                tactic: 'Local',
            },
        ]

        const result = filterDevicesByType(devices, ['Desktop', 'Laptop'])

        expect(result).toHaveLength(0)
    })

    it('should return empty array when given empty array', () => {
        const result = filterDevicesByType([], ['Desktop'])

        expect(result).toHaveLength(0)
    })

    it('should return empty array when matches array is empty', () => {
        const devices: ClientReportingDevice[] = [
            {
                id: '1',
                device: 'Desktop',
                impressions_30d: 1000,
                clicks_30d: 50,
                ctr_30d: 0.05,
                tactic: 'Local',
            },
        ]

        const result = filterDevicesByType(devices, [])

        expect(result).toHaveLength(0)
    })

    it('should handle case-insensitive matching', () => {
        const devices: ClientReportingDevice[] = [
            {
                id: '1',
                device: 'DESKTOP',
                impressions_30d: 1000,
                clicks_30d: 50,
                ctr_30d: 0.05,
                tactic: 'Local',
            },
            {
                id: '2',
                device: 'desktop',
                impressions_30d: 2000,
                clicks_30d: 100,
                ctr_30d: 0.05,
                tactic: 'Local',
            },
            {
                id: '3',
                device: 'Desktop',
                impressions_30d: 500,
                clicks_30d: 25,
                ctr_30d: 0.05,
                tactic: 'Local',
            },
        ]

        const result = filterDevicesByType(devices, ['desktop'])

        expect(result).toHaveLength(3)
    })

    it('should handle partial matches', () => {
        const devices: ClientReportingDevice[] = [
            {
                id: '1',
                device: 'Mobile Phone',
                impressions_30d: 1000,
                clicks_30d: 50,
                ctr_30d: 0.05,
                tactic: 'Local',
            },
            {
                id: '2',
                device: 'Desktop Computer',
                impressions_30d: 2000,
                clicks_30d: 100,
                ctr_30d: 0.05,
                tactic: 'Local',
            },
            {
                id: '3',
                device: 'Tablet Device',
                impressions_30d: 500,
                clicks_30d: 25,
                ctr_30d: 0.05,
                tactic: 'Local',
            },
        ]

        const result = filterDevicesByType(devices, ['Mobile', 'Desktop'])

        expect(result).toHaveLength(2)
        expect(result[0].device).toBe('Mobile Phone')
        expect(result[1].device).toBe('Desktop Computer')
    })

    it('should match if device name includes any of the match strings', () => {
        const devices: ClientReportingDevice[] = [
            {
                id: '1',
                device: 'Desktop',
                impressions_30d: 1000,
                clicks_30d: 50,
                ctr_30d: 0.05,
                tactic: 'Local',
            },
            {
                id: '2',
                device: 'Laptop',
                impressions_30d: 2000,
                clicks_30d: 100,
                ctr_30d: 0.05,
                tactic: 'Local',
            },
            {
                id: '3',
                device: 'PC',
                impressions_30d: 500,
                clicks_30d: 25,
                ctr_30d: 0.05,
                tactic: 'Local',
            },
            {
                id: '4',
                device: 'Mobile',
                impressions_30d: 300,
                clicks_30d: 15,
                ctr_30d: 0.05,
                tactic: 'Local',
            },
        ]

        const result = filterDevicesByType(devices, ['Desktop', 'Laptop', 'PC'])

        expect(result).toHaveLength(3)
        expect(result.map((d) => d.device)).toEqual(['Desktop', 'Laptop', 'PC'])
    })

    it('should preserve device properties in filtered results', () => {
        const devices: ClientReportingDevice[] = [
            {
                id: '1',
                device: 'Desktop',
                impressions_30d: 1000,
                clicks_30d: 50,
                ctr_30d: 0.05,
                tactic: 'Local',
            },
        ]

        const result = filterDevicesByType(devices, ['Desktop'])

        expect(result).toHaveLength(1)
        expect(result[0]).toEqual(devices[0])
    })

    it('should handle multiple matches for same device', () => {
        const devices: ClientReportingDevice[] = [
            {
                id: '1',
                device: 'Desktop',
                impressions_30d: 1000,
                clicks_30d: 50,
                ctr_30d: 0.05,
                tactic: 'Local',
            },
        ]

        const result = filterDevicesByType(devices, ['Desktop', 'PC', 'Laptop'])

        expect(result).toHaveLength(1)
        expect(result[0].device).toBe('Desktop')
    })

    it('should handle special characters in device names', () => {
        const devices: ClientReportingDevice[] = [
            {
                id: '1',
                device: 'Set Top Box',
                impressions_30d: 1000,
                clicks_30d: 50,
                ctr_30d: 0.05,
                tactic: 'Local',
            },
            {
                id: '2',
                device: 'Game Console',
                impressions_30d: 2000,
                clicks_30d: 100,
                ctr_30d: 0.05,
                tactic: 'Local',
            },
        ]

        const result = filterDevicesByType(devices, ['Set Top Box', 'Game Console'])

        expect(result).toHaveLength(2)
        expect(result[0].device).toBe('Set Top Box')
        expect(result[1].device).toBe('Game Console')
    })
})
