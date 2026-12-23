import { describe, it, expect } from 'vitest'
import { transformDeviceData } from './transformDeviceData'
import { TARGETING_TABS, type SelectedTargetingTab } from '@/ui/LocalTargeting/contexts/TargetingTypeContext'
import type { ClientReportingDevice } from '@/ui/LocalTargeting/hooks/useGetLocalTargetingData/mock'

describe('transformDeviceData', () => {
    describe('Filtering by Tactic Type', () => {
        it('should only include devices with tactic = Local for GEOTARGETING type', () => {
            const input: ClientReportingDevice[] = [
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
                    tactic: 'RTG',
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

            const result = transformDeviceData(input, TARGETING_TABS.GEOTARGETING)

            expect(result).toHaveLength(2)
            expect(result[0].deviceType).toBe('Mobile')
            expect(result[1].deviceType).toBe('Tablet')
        })

        it('should only include devices with tactic = RTG for RETARGETING type', () => {
            const input: ClientReportingDevice[] = [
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
                    tactic: 'RTG',
                },
                {
                    id: '3',
                    device: 'Tablet',
                    impressions_30d: 500,
                    clicks_30d: 25,
                    ctr_30d: 0.05,
                    tactic: 'RTG',
                },
            ]

            const result = transformDeviceData(input, TARGETING_TABS.RETARGETING)

            expect(result).toHaveLength(2)
            expect(result.map((item) => item.deviceType)).toEqual(['Desktop', 'Tablet'])
            expect(result[0].deviceType).toBe('Desktop')
            expect(result[1].deviceType).toBe('Tablet')
        })

        it('should return empty array when no data matches the targeting type', () => {
            const input: ClientReportingDevice[] = [
                {
                    id: '1',
                    device: 'Mobile',
                    impressions_30d: 1000,
                    clicks_30d: 50,
                    ctr_30d: 0.05,
                    tactic: 'RTG',
                },
            ]

            const result = transformDeviceData(input, TARGETING_TABS.GEOTARGETING)

            expect(result).toHaveLength(0)
        })

        it('should ignore devices with unrecognized tactic values', () => {
            const input: ClientReportingDevice[] = [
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
                    tactic: 'Unknown',
                },
            ]

            const result = transformDeviceData(input, TARGETING_TABS.GEOTARGETING)

            expect(result).toHaveLength(1)
            expect(result[0].deviceType).toBe('Mobile')
        })
    })

    describe('Grouping Device Data', () => {
        it('should aggregate impressions and clicks for the same device type', () => {
            const input: ClientReportingDevice[] = [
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
                    device: 'Mobile',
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

            const result = transformDeviceData(input, TARGETING_TABS.GEOTARGETING)

            expect(result).toHaveLength(2)

            // Mobile has more impressions (3000) so it's first after sorting
            expect(result[0].deviceType).toBe('Mobile')
            expect(result[0].impressions).toBe(3000)
            expect(result[0].clicks).toBe(150)

            // Desktop has fewer impressions (500) so it's second
            expect(result[1].deviceType).toBe('Desktop')
            expect(result[1].impressions).toBe(500)
            expect(result[1].clicks).toBe(25)
        })

        it('should calculate correct CTR from grouped data', () => {
            const input: ClientReportingDevice[] = [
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
                    device: 'Mobile',
                    impressions_30d: 2000,
                    clicks_30d: 100,
                    ctr_30d: 0.05,
                    tactic: 'Local',
                },
            ]

            const result = transformDeviceData(input, TARGETING_TABS.GEOTARGETING)

            expect(result).toHaveLength(1)
            expect(result[0].ctr).toBe(150 / 3000) // clicks / impressions
        })

        it('should handle multiple device types (Mobile, Desktop, Tablet)', () => {
            const input: ClientReportingDevice[] = [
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

            const result = transformDeviceData(input, TARGETING_TABS.GEOTARGETING)

            expect(result).toHaveLength(3)

            expect(result[0].deviceType).toBe('Desktop')
            expect(result[1].deviceType).toBe('Mobile')
            expect(result[2].deviceType).toBe('Tablet')
        })
    })

    describe('Filtering Zero Impressions', () => {
        it('should exclude devices where total grouped impressions equals 0', () => {
            const input: ClientReportingDevice[] = [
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
                    impressions_30d: 0,
                    clicks_30d: 0,
                    ctr_30d: 0,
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

            const result = transformDeviceData(input, TARGETING_TABS.GEOTARGETING)

            expect(result).toHaveLength(2)

            expect(result[0].deviceType).toBe('Mobile')
            expect(result[1].deviceType).toBe('Tablet')
        })

        it('should keep devices with impressions > 0 even if clicks = 0', () => {
            const input: ClientReportingDevice[] = [
                {
                    id: '1',
                    device: 'Mobile',
                    impressions_30d: 1000,
                    clicks_30d: 0,
                    ctr_30d: 0,
                    tactic: 'Local',
                },
                {
                    id: '2',
                    device: 'Desktop',
                    impressions_30d: 0,
                    clicks_30d: 0,
                    ctr_30d: 0,
                    tactic: 'Local',
                },
            ]

            const result = transformDeviceData(input, TARGETING_TABS.GEOTARGETING)

            expect(result).toHaveLength(1)
            expect(result[0].deviceType).toBe('Mobile')
            expect(result[0].impressions).toBe(1000)
            expect(result[0].clicks).toBe(0)
            expect(result[0].ctr).toBe(0)
        })

        it('should exclude devices when grouped impressions sum to 0', () => {
            const input: ClientReportingDevice[] = [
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
                    impressions_30d: 500,
                    clicks_30d: 25,
                    ctr_30d: 0.05,
                    tactic: 'Local',
                },
                {
                    id: '3',
                    device: 'Desktop',
                    impressions_30d: -500,
                    clicks_30d: -25,
                    ctr_30d: 0.05,
                    tactic: 'Local',
                },
            ]

            const result = transformDeviceData(input, TARGETING_TABS.GEOTARGETING)

            expect(result).toHaveLength(1)
            expect(result[0].deviceType).toBe('Mobile')
        })
    })

    describe('Sorting Behavior', () => {
        it('should sort by impressions descending (highest first)', () => {
            const input: ClientReportingDevice[] = [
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
                    impressions_30d: 3000,
                    clicks_30d: 150,
                    ctr_30d: 0.05,
                    tactic: 'Local',
                },
                {
                    id: '3',
                    device: 'Tablet',
                    impressions_30d: 2000,
                    clicks_30d: 100,
                    ctr_30d: 0.05,
                    tactic: 'Local',
                },
            ]

            const result = transformDeviceData(input, TARGETING_TABS.GEOTARGETING)

            expect(result).toHaveLength(3)
            expect(result[0].deviceType).toBe('Desktop')
            expect(result[0].impressions).toBe(3000)
            expect(result[1].deviceType).toBe('Tablet')
            expect(result[1].impressions).toBe(2000)
            expect(result[2].deviceType).toBe('Mobile')
            expect(result[2].impressions).toBe(1000)
        })

        it('should sort by clicks when impressions are equal', () => {
            const input: ClientReportingDevice[] = [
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
                    impressions_30d: 1000,
                    clicks_30d: 150,
                    ctr_30d: 0.15,
                    tactic: 'Local',
                },
                {
                    id: '3',
                    device: 'Tablet',
                    impressions_30d: 1000,
                    clicks_30d: 100,
                    ctr_30d: 0.1,
                    tactic: 'Local',
                },
            ]

            const result = transformDeviceData(input, TARGETING_TABS.GEOTARGETING)

            expect(result).toHaveLength(3)
            expect(result[0].deviceType).toBe('Desktop')
            expect(result[0].clicks).toBe(150)
            expect(result[1].deviceType).toBe('Tablet')
            expect(result[1].clicks).toBe(100)
            expect(result[2].deviceType).toBe('Mobile')
            expect(result[2].clicks).toBe(50)
        })

        it('should sort correctly when grouping multiple entries of the same device', () => {
            const input: ClientReportingDevice[] = [
                {
                    id: '1',
                    device: 'Mobile',
                    impressions_30d: 500,
                    clicks_30d: 25,
                    ctr_30d: 0.05,
                    tactic: 'Local',
                },
                {
                    id: '2',
                    device: 'Mobile',
                    impressions_30d: 500,
                    clicks_30d: 25,
                    ctr_30d: 0.05,
                    tactic: 'Local',
                },
                {
                    id: '3',
                    device: 'Desktop',
                    impressions_30d: 2000,
                    clicks_30d: 100,
                    ctr_30d: 0.05,
                    tactic: 'Local',
                },
            ]

            const result = transformDeviceData(input, TARGETING_TABS.GEOTARGETING)

            expect(result).toHaveLength(2)
            expect(result[0].deviceType).toBe('Desktop')
            expect(result[0].impressions).toBe(2000)
            expect(result[1].deviceType).toBe('Mobile')
            expect(result[1].impressions).toBe(1000)
        })
    })

    describe('Output Mapping', () => {
        it('should correctly map to DeviceTypes structure', () => {
            const input: ClientReportingDevice[] = [
                {
                    id: '1',
                    device: 'Mobile',
                    impressions_30d: 1000,
                    clicks_30d: 50,
                    ctr_30d: 0.05,
                    tactic: 'Local',
                },
            ]

            const result = transformDeviceData(input, TARGETING_TABS.GEOTARGETING)

            expect(result).toHaveLength(1)
            expect(result[0]).toMatchObject({
                deviceType: 'Mobile',
                impressions: 1000,
                clicks: 50,
                ctr: 0.05,
                previous_impressions: 1000,
                change: 'no-change',
            })
            expect(result[0].color).toBeDefined()
            expect(result[0].color).toHaveProperty('dark')
            expect(result[0].color).toHaveProperty('light')
        })

        it('should assign colors from the predefined palette', () => {
            const input: ClientReportingDevice[] = [
                {
                    id: '1',
                    device: 'Mobile',
                    impressions_30d: 3000,
                    clicks_30d: 150,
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
                    impressions_30d: 1000,
                    clicks_30d: 50,
                    ctr_30d: 0.05,
                    tactic: 'Local',
                },
            ]

            const result = transformDeviceData(input, TARGETING_TABS.GEOTARGETING)

            expect(result).toHaveLength(3)
            expect(result[0].color).toEqual({ dark: '#30B4CB', light: '#30B4CB' })
            expect(result[1].color).toEqual({ dark: 'rgb(var(--slate-100))', light: '#0F172A' })
            expect(result[2].color).toEqual({ dark: '#FCD34D', light: '#FCD34D' })
        })

        it('should set change to no-change for all items', () => {
            const input: ClientReportingDevice[] = [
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

            const result = transformDeviceData(input, TARGETING_TABS.GEOTARGETING)

            expect(result).toHaveLength(2)
            expect(result[0].change).toBe('no-change')
            expect(result[1].change).toBe('no-change')
        })
    })

    describe('Edge Cases', () => {
        it('should return empty array for empty input', () => {
            const result = transformDeviceData([], TARGETING_TABS.GEOTARGETING)

            expect(result).toEqual([])
        })

        it('should handle single device entry', () => {
            const input: ClientReportingDevice[] = [
                {
                    id: '1',
                    device: 'Mobile',
                    impressions_30d: 1000,
                    clicks_30d: 50,
                    ctr_30d: 0.05,
                    tactic: 'Local',
                },
            ]

            const result = transformDeviceData(input, TARGETING_TABS.GEOTARGETING)

            expect(result).toHaveLength(1)
            expect(result[0].deviceType).toBe('Mobile')
            expect(result[0].impressions).toBe(1000)
            expect(result[0].clicks).toBe(50)
        })

        it('should handle more than 3 device types (uses last color for index >= 3)', () => {
            const input: ClientReportingDevice[] = [
                {
                    id: '1',
                    device: 'Mobile',
                    impressions_30d: 4000,
                    clicks_30d: 200,
                    ctr_30d: 0.05,
                    tactic: 'Local',
                },
                {
                    id: '2',
                    device: 'Desktop',
                    impressions_30d: 3000,
                    clicks_30d: 150,
                    ctr_30d: 0.05,
                    tactic: 'Local',
                },
                {
                    id: '3',
                    device: 'Tablet',
                    impressions_30d: 2000,
                    clicks_30d: 100,
                    ctr_30d: 0.05,
                    tactic: 'Local',
                },
                {
                    id: '4',
                    device: 'Smart TV',
                    impressions_30d: 1000,
                    clicks_30d: 50,
                    ctr_30d: 0.05,
                    tactic: 'Local',
                },
            ]

            const result = transformDeviceData(input, TARGETING_TABS.GEOTARGETING)

            expect(result).toHaveLength(4)
            expect(result[0].color).toEqual({ dark: '#30B4CB', light: '#30B4CB' })
            expect(result[1].color).toEqual({ dark: 'rgb(var(--slate-100))', light: '#0F172A' })
            expect(result[2].color).toEqual({ dark: '#FCD34D', light: '#FCD34D' })
            expect(result[3].color).toEqual({ dark: '#FCD34D', light: '#FCD34D' }) // Uses last color
        })

        it('should handle invalid targeting type gracefully', () => {
            const input: ClientReportingDevice[] = [
                {
                    id: '1',
                    device: 'Mobile',
                    impressions_30d: 1000,
                    clicks_30d: 50,
                    ctr_30d: 0.05,
                    tactic: 'Local',
                },
            ]

            // Using an invalid targeting type (not GEOTARGETING or RETARGETING)
            const result = transformDeviceData(input, 'invalid' as SelectedTargetingTab)

            expect(result).toEqual([])
        })
    })
})
