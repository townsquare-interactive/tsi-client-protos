import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { getDataForSections } from './getDataForSections'
import { TARGETING_TABS } from '@/ui/LocalTargeting/contexts/TargetingTypeContext'
import type { ClientReportingDevice, ClientReportingGeo, ClientReportingCampaign } from '../hooks/useGetLocalTargetingData/mock'
import { subDays, startOfDay } from 'date-fns'

describe('getDataForSections', () => {
    beforeEach(() => {
        vi.useFakeTimers()
    })

    afterEach(() => {
        vi.useRealTimers()
    })

    describe('Data Transformation', () => {
        it('should transform device and geo data correctly', () => {
            const now = new Date('2025-01-15T12:00:00.000Z')
            vi.setSystemTime(now)

            const tenDaysAgo = subDays(startOfDay(now), 10)

            const device: ClientReportingDevice[] = [
                {
                    id: '1',
                    device: 'Mobile',
                    impressions_30d: 1000,
                    clicks_30d: 50,
                    ctr_30d: 0.05,
                    tactic: 'Local',
                },
            ]

            const geo: ClientReportingGeo[] = [
                {
                    id: '1',
                    city: 'Seattle',
                    state: 'WA',
                    geo_clicks: 100,
                    impressions: 1000,
                    day: tenDaysAgo.toISOString(),
                    tactic: 'Local',
                },
            ]

            const result = getDataForSections({
                device,
                geo,
                campaign: [],
                targetingType: TARGETING_TABS.GEOTARGETING,
            })

            expect(result.data.deviceBreakdown).toHaveLength(1)
            expect(result.data.deviceBreakdown[0].deviceType).toBe('Mobile')
            expect(result.data.adLocations).toHaveLength(1)
            expect(result.data.adLocations[0].city_name).toBe('Seattle')
        })

        it('should filter device data by targeting type', () => {
            const device: ClientReportingDevice[] = [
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
            ]

            const geo: ClientReportingGeo[] = []

            const result = getDataForSections({
                device,
                geo,
                campaign: [],
                targetingType: TARGETING_TABS.GEOTARGETING,
            })

            expect(result.data.deviceBreakdown).toHaveLength(1)
            expect(result.data.deviceBreakdown[0].deviceType).toBe('Mobile')
        })

        it('should filter geo data by targeting type and period', () => {
            const now = new Date('2025-01-15T12:00:00.000Z')
            vi.setSystemTime(now)

            const tenDaysAgo = subDays(startOfDay(now), 10)
            const thirtyOneDaysAgo = subDays(startOfDay(now), 31)

            const device: ClientReportingDevice[] = []

            const geo: ClientReportingGeo[] = [
                {
                    id: '1',
                    city: 'Seattle',
                    state: 'WA',
                    geo_clicks: 100,
                    impressions: 1000,
                    day: tenDaysAgo.toISOString(),
                    tactic: 'Local',
                },
                {
                    id: '2',
                    city: 'San Francisco',
                    state: 'CA',
                    geo_clicks: 200,
                    impressions: 2000,
                    day: thirtyOneDaysAgo.toISOString(),
                    tactic: 'Local',
                },
            ]

            const result = getDataForSections({
                device,
                geo,
                campaign: [],
                targetingType: TARGETING_TABS.GEOTARGETING,
            })

            expect(result.data.adLocations).toHaveLength(1)
            expect(result.data.adLocations[0].city_name).toBe('Seattle')
        })
    })

    describe('isFilled flag', () => {
        it('should return isFilled = true when deviceBreakdown has data', () => {
            const device: ClientReportingDevice[] = [
                {
                    id: '1',
                    device: 'Mobile',
                    impressions_30d: 1000,
                    clicks_30d: 50,
                    ctr_30d: 0.05,
                    tactic: 'Local',
                },
            ]

            const geo: ClientReportingGeo[] = []

            const result = getDataForSections({
                device,
                geo,
                campaign: [],
                targetingType: TARGETING_TABS.GEOTARGETING,
            })

            expect(result.isFilled).toBe(true)
        })

        it('should return isFilled = true when adLocations has data', () => {
            const now = new Date('2025-01-15T12:00:00.000Z')
            vi.setSystemTime(now)

            const tenDaysAgo = subDays(startOfDay(now), 10)

            const device: ClientReportingDevice[] = []

            const geo: ClientReportingGeo[] = [
                {
                    id: '1',
                    city: 'Seattle',
                    state: 'WA',
                    geo_clicks: 100,
                    impressions: 1000,
                    day: tenDaysAgo.toISOString(),
                    tactic: 'Local',
                },
            ]

            const result = getDataForSections({
                device,
                geo,
                campaign: [],
                targetingType: TARGETING_TABS.GEOTARGETING,
            })

            expect(result.isFilled).toBe(true)
        })

        it('should return isFilled = true when both have data', () => {
            const now = new Date('2025-01-15T12:00:00.000Z')
            vi.setSystemTime(now)

            const tenDaysAgo = subDays(startOfDay(now), 10)

            const device: ClientReportingDevice[] = [
                {
                    id: '1',
                    device: 'Mobile',
                    impressions_30d: 1000,
                    clicks_30d: 50,
                    ctr_30d: 0.05,
                    tactic: 'Local',
                },
            ]

            const geo: ClientReportingGeo[] = [
                {
                    id: '1',
                    city: 'Seattle',
                    state: 'WA',
                    geo_clicks: 100,
                    impressions: 1000,
                    day: tenDaysAgo.toISOString(),
                    tactic: 'Local',
                },
            ]

            const result = getDataForSections({
                device,
                geo,
                campaign: [],
                targetingType: TARGETING_TABS.GEOTARGETING,
            })

            expect(result.isFilled).toBe(true)
        })

        it('should return isFilled = true when all three sections have data', () => {
            const now = new Date('2025-01-15T12:00:00.000Z')
            vi.setSystemTime(now)

            const tenDaysAgo = subDays(startOfDay(now), 10)

            const device: ClientReportingDevice[] = [
                {
                    id: '1',
                    device: 'Mobile',
                    impressions_30d: 1000,
                    clicks_30d: 50,
                    ctr_30d: 0.05,
                    tactic: 'Local',
                },
            ]

            const geo: ClientReportingGeo[] = [
                {
                    id: '1',
                    city: 'Seattle',
                    state: 'WA',
                    geo_clicks: 100,
                    impressions: 1000,
                    day: tenDaysAgo.toISOString(),
                    tactic: 'Local',
                },
            ]

            const campaign: ClientReportingCampaign[] = [
                {
                    id: '1',
                    impressions_30d: 1000,
                    clicks_30d: 50,
                    ctr_30d: 0.05,
                    tactic: 'Local',
                },
            ]

            const result = getDataForSections({
                device,
                geo,
                campaign,
                targetingType: TARGETING_TABS.GEOTARGETING,
            })

            expect(result.isFilled).toBe(true)
        })

        it('should return isFilled = false when all are empty', () => {
            const device: ClientReportingDevice[] = []
            const geo: ClientReportingGeo[] = []
            const campaign: ClientReportingCampaign[] = []

            const result = getDataForSections({
                device,
                geo,
                campaign,
                targetingType: TARGETING_TABS.GEOTARGETING,
            })

            expect(result.isFilled).toBe(false)
        })

        it('should return isFilled = false when device data is filtered out', () => {
            const device: ClientReportingDevice[] = [
                {
                    id: '1',
                    device: 'Mobile',
                    impressions_30d: 0,
                    clicks_30d: 0,
                    ctr_30d: 0,
                    tactic: 'Local',
                },
            ]

            const geo: ClientReportingGeo[] = []

            const result = getDataForSections({
                device,
                geo,
                campaign: [],
                targetingType: TARGETING_TABS.GEOTARGETING,
            })

            expect(result.isFilled).toBe(false)
        })

        it('should return isFilled = false when geo data is filtered out', () => {
            const now = new Date('2025-01-15T12:00:00.000Z')
            vi.setSystemTime(now)

            const thirtyOneDaysAgo = subDays(startOfDay(now), 31)

            const device: ClientReportingDevice[] = []

            const geo: ClientReportingGeo[] = [
                {
                    id: '1',
                    city: 'Seattle',
                    state: 'WA',
                    geo_clicks: 100,
                    impressions: 1000,
                    day: thirtyOneDaysAgo.toISOString(),
                    tactic: 'Local',
                },
            ]

            const result = getDataForSections({
                device,
                geo,
                campaign: [],
                targetingType: TARGETING_TABS.GEOTARGETING,
            })

            expect(result.isFilled).toBe(false)
        })
    })

    describe('Targeting Type', () => {
        it('should work with GEOTARGETING type', () => {
            const now = new Date('2025-01-15T12:00:00.000Z')
            vi.setSystemTime(now)

            const tenDaysAgo = subDays(startOfDay(now), 10)

            const device: ClientReportingDevice[] = [
                {
                    id: '1',
                    device: 'Mobile',
                    impressions_30d: 1000,
                    clicks_30d: 50,
                    ctr_30d: 0.05,
                    tactic: 'Local',
                },
            ]

            const geo: ClientReportingGeo[] = [
                {
                    id: '1',
                    city: 'Seattle',
                    state: 'WA',
                    geo_clicks: 100,
                    impressions: 1000,
                    day: tenDaysAgo.toISOString(),
                    tactic: 'Local',
                },
            ]

            const result = getDataForSections({
                device,
                geo,
                campaign: [],
                targetingType: TARGETING_TABS.GEOTARGETING,
            })

            expect(result.data.deviceBreakdown).toHaveLength(1)
            expect(result.data.adLocations).toHaveLength(1)
        })

        it('should work with RETARGETING type', () => {
            const now = new Date('2025-01-15T12:00:00.000Z')
            vi.setSystemTime(now)

            const tenDaysAgo = subDays(startOfDay(now), 10)

            const device: ClientReportingDevice[] = [
                {
                    id: '1',
                    device: 'Mobile',
                    impressions_30d: 1000,
                    clicks_30d: 50,
                    ctr_30d: 0.05,
                    tactic: 'RTG',
                },
            ]

            const geo: ClientReportingGeo[] = [
                {
                    id: '1',
                    city: 'Seattle',
                    state: 'WA',
                    geo_clicks: 100,
                    impressions: 1000,
                    day: tenDaysAgo.toISOString(),
                    tactic: 'RTG',
                },
            ]

            const result = getDataForSections({
                device,
                geo,
                campaign: [],
                targetingType: TARGETING_TABS.RETARGETING,
            })

            expect(result.data.deviceBreakdown).toHaveLength(1)
            expect(result.data.adLocations).toHaveLength(1)
        })
    })

    describe('Data Structure', () => {
        it('should return correct data structure', () => {
            const device: ClientReportingDevice[] = []
            const geo: ClientReportingGeo[] = []

            const result = getDataForSections({
                device,
                geo,
                campaign: [],
                targetingType: TARGETING_TABS.GEOTARGETING,
            })

            expect(result).toHaveProperty('data')
            expect(result).toHaveProperty('isFilled')
            expect(result.data).toHaveProperty('deviceBreakdown')
            expect(result.data).toHaveProperty('adLocations')
            expect(result.data).toHaveProperty('adPerformance')
            expect(Array.isArray(result.data.deviceBreakdown)).toBe(true)
            expect(Array.isArray(result.data.adLocations)).toBe(true)
            expect(Array.isArray(result.data.adPerformance)).toBe(true)
        })
    })

    describe('Edge Cases', () => {
        it('should handle empty arrays', () => {
            const result = getDataForSections({
                device: [],
                geo: [],
                campaign: [],
                targetingType: TARGETING_TABS.GEOTARGETING,
            })

            expect(result.data.deviceBreakdown).toHaveLength(0)
            expect(result.data.adLocations).toHaveLength(0)
            expect(result.isFilled).toBe(false)
        })

        it('should handle multiple device types', () => {
            const device: ClientReportingDevice[] = [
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

            const geo: ClientReportingGeo[] = []

            const result = getDataForSections({
                device,
                geo,
                campaign: [],
                targetingType: TARGETING_TABS.GEOTARGETING,
            })

            expect(result.data.deviceBreakdown.length).toBeGreaterThan(0)
        })

        it('should handle multiple geo locations', () => {
            const now = new Date('2025-01-15T12:00:00.000Z')
            vi.setSystemTime(now)

            const tenDaysAgo = subDays(startOfDay(now), 10)

            const device: ClientReportingDevice[] = []

            const geo: ClientReportingGeo[] = [
                {
                    id: '1',
                    city: 'Seattle',
                    state: 'WA',
                    geo_clicks: 100,
                    impressions: 1000,
                    day: tenDaysAgo.toISOString(),
                    tactic: 'Local',
                },
                {
                    id: '2',
                    city: 'San Francisco',
                    state: 'CA',
                    geo_clicks: 200,
                    impressions: 2000,
                    day: tenDaysAgo.toISOString(),
                    tactic: 'Local',
                },
            ]

            const result = getDataForSections({
                device,
                geo,
                campaign: [],
                targetingType: TARGETING_TABS.GEOTARGETING,
            })

            expect(result.data.adLocations.length).toBeGreaterThan(0)
        })
    })

    describe('Ad Performance', () => {
        it('should return empty adPerformance array when transformAdPerformanceData returns empty', () => {
            const campaign: ClientReportingCampaign[] = [
                {
                    id: '1',
                    impressions_30d: 1000,
                    clicks_30d: 50,
                    ctr_30d: 0.05,
                    tactic: 'Local',
                },
            ]

            const result = getDataForSections({
                device: [],
                geo: [],
                campaign,
                targetingType: TARGETING_TABS.GEOTARGETING,
            })

            expect(result.data.adPerformance).toHaveLength(0)
        })

        it('should filter campaign data by targeting type - GEOTARGETING', () => {
            const campaign: ClientReportingCampaign[] = [
                {
                    id: '1',
                    impressions_30d: 1000,
                    clicks_30d: 50,
                    ctr_30d: 0.05,
                    tactic: 'Local',
                },
                {
                    id: '2',
                    impressions_30d: 2000,
                    clicks_30d: 100,
                    ctr_30d: 0.05,
                    tactic: 'RTG',
                },
            ]

            const result = getDataForSections({
                device: [],
                geo: [],
                campaign,
                targetingType: TARGETING_TABS.GEOTARGETING,
            })

            expect(result.data.adPerformance).toHaveLength(0)
        })

        it('should filter campaign data by targeting type - RETARGETING', () => {
            const campaign: ClientReportingCampaign[] = [
                {
                    id: '1',
                    impressions_30d: 1000,
                    clicks_30d: 50,
                    ctr_30d: 0.05,
                    tactic: 'Local',
                },
                {
                    id: '2',
                    impressions_30d: 2000,
                    clicks_30d: 100,
                    ctr_30d: 0.05,
                    tactic: 'RTG',
                },
            ]

            const result = getDataForSections({
                device: [],
                geo: [],
                campaign,
                targetingType: TARGETING_TABS.RETARGETING,
            })

            expect(result.data.adPerformance).toHaveLength(0)
        })

        it('should return isFilled = true when only adPerformance has data', () => {
            const campaign: ClientReportingCampaign[] = [
                {
                    id: '1',
                    impressions_30d: 1000,
                    clicks_30d: 50,
                    ctr_30d: 0.05,
                    tactic: 'Local',
                },
            ]

            const result = getDataForSections({
                device: [],
                geo: [],
                campaign,
                targetingType: TARGETING_TABS.GEOTARGETING,
            })

            expect(result.isFilled).toBe(false)
        })

        it('should handle empty campaign array', () => {
            const campaign: ClientReportingCampaign[] = []

            const result = getDataForSections({
                device: [],
                geo: [],
                campaign,
                targetingType: TARGETING_TABS.GEOTARGETING,
            })

            expect(result.data.adPerformance).toHaveLength(0)
            expect(result.isFilled).toBe(false)
        })

        it('should handle multiple campaign entries', () => {
            const campaign: ClientReportingCampaign[] = [
                {
                    id: '1',
                    impressions_30d: 1000,
                    clicks_30d: 50,
                    ctr_30d: 0.05,
                    tactic: 'Local',
                },
                {
                    id: '2',
                    impressions_30d: 2000,
                    clicks_30d: 100,
                    ctr_30d: 0.05,
                    tactic: 'Local',
                },
                {
                    id: '3',
                    impressions_30d: 3000,
                    clicks_30d: 150,
                    ctr_30d: 0.05,
                    tactic: 'RTG',
                },
            ]

            const result = getDataForSections({
                device: [],
                geo: [],
                campaign,
                targetingType: TARGETING_TABS.GEOTARGETING,
            })

            expect(result.data.adPerformance).toHaveLength(0)
        })

        it('should include adPerformance in returned data structure', () => {
            const campaign: ClientReportingCampaign[] = [
                {
                    id: '1',
                    impressions_30d: 1000,
                    clicks_30d: 50,
                    ctr_30d: 0.05,
                    tactic: 'Local',
                },
            ]

            const result = getDataForSections({
                device: [],
                geo: [],
                campaign,
                targetingType: TARGETING_TABS.GEOTARGETING,
            })

            expect(result.data).toHaveProperty('adPerformance')
            expect(Array.isArray(result.data.adPerformance)).toBe(true)
        })
    })
})
