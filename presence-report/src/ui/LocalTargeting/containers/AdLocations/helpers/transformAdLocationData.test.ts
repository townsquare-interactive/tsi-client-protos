import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { transformAdLocationData } from './transformAdLocationData'
import { TARGETING_TABS } from '@/ui/LocalTargeting/contexts/TargetingTypeContext'
import type { ClientReportingGeo } from '@/ui/LocalTargeting/hooks/useGetLocalTargetingData/mock'
import { subDays, startOfDay } from 'date-fns'

describe('transformAdLocationData', () => {
    beforeEach(() => {
        vi.useFakeTimers()
    })

    afterEach(() => {
        vi.useRealTimers()
    })

    describe('Filtering by Tactic Type', () => {
        it('should only include entities with tactic = Local for GEOTARGETING type', () => {
            const now = new Date('2025-01-15T12:00:00.000Z')
            vi.setSystemTime(now)

            const tenDaysAgo = subDays(startOfDay(now), 10)

            const input: ClientReportingGeo[] = [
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
                    tactic: 'RTG',
                },
            ]

            const result = transformAdLocationData(input, TARGETING_TABS.GEOTARGETING, '30d')

            expect(result).toHaveLength(1)
            expect(result[0].city_name).toBe('Seattle')
            expect(result[0].region_name).toBe('WA')
        })

        it('should only include entities with tactic = RTG for RETARGETING type', () => {
            const now = new Date('2025-01-15T12:00:00.000Z')
            vi.setSystemTime(now)

            const tenDaysAgo = subDays(startOfDay(now), 10)

            const input: ClientReportingGeo[] = [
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
                    tactic: 'RTG',
                },
            ]

            const result = transformAdLocationData(input, TARGETING_TABS.RETARGETING, '30d')

            expect(result).toHaveLength(1)
            expect(result[0].city_name).toBe('San Francisco')
            expect(result[0].region_name).toBe('CA')
        })
    })

    describe('Filtering by Period', () => {
        it('should filter entities within 30d period', () => {
            const now = new Date('2025-01-15T12:00:00.000Z')
            vi.setSystemTime(now)

            const tenDaysAgo = subDays(startOfDay(now), 10)
            const thirtyOneDaysAgo = subDays(startOfDay(now), 31)

            const input: ClientReportingGeo[] = [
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

            const result = transformAdLocationData(input, TARGETING_TABS.GEOTARGETING, '30d')

            expect(result).toHaveLength(1)
            expect(result[0].city_name).toBe('Seattle')
        })

        it('should filter entities within 6m period', () => {
            const now = new Date('2025-01-15T12:00:00.000Z')
            vi.setSystemTime(now)

            const threeMonthsAgo = new Date('2024-10-15T12:00:00.000Z')
            const sevenMonthsAgo = new Date('2024-06-15T12:00:00.000Z')

            const input: ClientReportingGeo[] = [
                {
                    id: '1',
                    city: 'Seattle',
                    state: 'WA',
                    geo_clicks: 100,
                    impressions: 1000,
                    day: threeMonthsAgo.toISOString(),
                    tactic: 'Local',
                },
                {
                    id: '2',
                    city: 'San Francisco',
                    state: 'CA',
                    geo_clicks: 200,
                    impressions: 2000,
                    day: sevenMonthsAgo.toISOString(),
                    tactic: 'Local',
                },
            ]

            const result = transformAdLocationData(input, TARGETING_TABS.GEOTARGETING, '6m')

            expect(result).toHaveLength(1)
            expect(result[0].city_name).toBe('Seattle')
        })
    })

    describe('Grouping and Aggregation', () => {
        it('should group entities by city+state and aggregate impressions and clicks', () => {
            const now = new Date('2025-01-15T12:00:00.000Z')
            vi.setSystemTime(now)

            const tenDaysAgo = subDays(startOfDay(now), 10)

            const input: ClientReportingGeo[] = [
                {
                    id: '1',
                    city: 'Los Angeles',
                    state: 'CA',
                    geo_clicks: 100,
                    impressions: 1000,
                    day: tenDaysAgo.toISOString(),
                    tactic: 'Local',
                },
                {
                    id: '2',
                    city: 'Los Angeles',
                    state: 'CA',
                    geo_clicks: 200,
                    impressions: 2000,
                    day: tenDaysAgo.toISOString(),
                    tactic: 'Local',
                },
            ]

            const result = transformAdLocationData(input, TARGETING_TABS.GEOTARGETING, '30d')

            expect(result).toHaveLength(1)
            expect(result[0].city_name).toBe('Los Angeles')
            expect(result[0].region_name).toBe('CA')
            expect(result[0].impressions).toBe(3000)
            expect(result[0].clicks).toBe(300)
        })
    })

    describe('Filtering Zero Impressions', () => {
        it('should exclude entities with zero impressions', () => {
            const now = new Date('2025-01-15T12:00:00.000Z')
            vi.setSystemTime(now)

            const tenDaysAgo = subDays(startOfDay(now), 10)

            const input: ClientReportingGeo[] = [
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
                    geo_clicks: 0,
                    impressions: 0,
                    day: tenDaysAgo.toISOString(),
                    tactic: 'Local',
                },
            ]

            const result = transformAdLocationData(input, TARGETING_TABS.GEOTARGETING, '30d')

            expect(result).toHaveLength(1)
            expect(result[0].city_name).toBe('Seattle')
        })
    })

    describe('Sorting', () => {
        it('should sort entities by impressions descending', () => {
            const now = new Date('2025-01-15T12:00:00.000Z')
            vi.setSystemTime(now)

            const tenDaysAgo = subDays(startOfDay(now), 10)

            const input: ClientReportingGeo[] = [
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
                    impressions: 3000,
                    day: tenDaysAgo.toISOString(),
                    tactic: 'Local',
                },
                {
                    id: '3',
                    city: 'Los Angeles',
                    state: 'CA',
                    geo_clicks: 150,
                    impressions: 2000,
                    day: tenDaysAgo.toISOString(),
                    tactic: 'Local',
                },
            ]

            const result = transformAdLocationData(input, TARGETING_TABS.GEOTARGETING, '30d')

            expect(result).toHaveLength(3)
            expect(result[0].city_name).toBe('San Francisco')
            expect(result[0].impressions).toBe(3000)
            expect(result[1].city_name).toBe('Los Angeles')
            expect(result[1].impressions).toBe(2000)
            expect(result[2].city_name).toBe('Seattle')
            expect(result[2].impressions).toBe(1000)
        })
    })

    describe('Limiting to 10 items', () => {
        it('should return maximum 10 items', () => {
            const now = new Date('2025-01-15T12:00:00.000Z')
            vi.setSystemTime(now)

            const tenDaysAgo = subDays(startOfDay(now), 10)

            const input: ClientReportingGeo[] = Array.from({ length: 15 }, (_, i) => ({
                id: `${i}`,
                city: `City${i}`,
                state: `ST${i}`,
                geo_clicks: 100,
                impressions: 1000 + i,
                day: tenDaysAgo.toISOString(),
                tactic: 'Local',
            }))

            const result = transformAdLocationData(input, TARGETING_TABS.GEOTARGETING, '30d')

            expect(result).toHaveLength(10)
        })
    })

    describe('Mapping to AdLocationsData', () => {
        it('should map entities to AdLocationsData structure', () => {
            const now = new Date('2025-01-15T12:00:00.000Z')
            vi.setSystemTime(now)

            const tenDaysAgo = subDays(startOfDay(now), 10)

            const input: ClientReportingGeo[] = [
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

            const result = transformAdLocationData(input, TARGETING_TABS.GEOTARGETING, '30d')

            expect(result).toHaveLength(1)
            expect(result[0]).toMatchObject({
                city_name: 'Seattle',
                region_name: 'WA',
                impressions: 1000,
                clicks: 100,
            })
            expect(result[0].lat).toBeDefined()
            expect(result[0].lon).toBeDefined()
            expect(typeof result[0].lat).toBe('number')
            expect(typeof result[0].lon).toBe('number')
        })

        it('should use mocked coordinates cyclically when there are more than mocked data items', () => {
            const now = new Date('2025-01-15T12:00:00.000Z')
            vi.setSystemTime(now)

            const tenDaysAgo = subDays(startOfDay(now), 10)

            // Create more than mockedApiData.adLocations.length items
            const input: ClientReportingGeo[] = Array.from({ length: 15 }, (_, i) => ({
                id: `${i}`,
                city: `City${i}`,
                state: `ST${i}`,
                geo_clicks: 100,
                impressions: 1000 + i,
                day: tenDaysAgo.toISOString(),
                tactic: 'Local',
            }))

            const result = transformAdLocationData(input, TARGETING_TABS.GEOTARGETING, '30d')

            expect(result).toHaveLength(10)
            // All items should have coordinates
            result.forEach((item) => {
                expect(item.lat).toBeDefined()
                expect(item.lon).toBeDefined()
            })
        })
    })

    describe('Edge Cases', () => {
        it('should return empty array when given empty array', () => {
            const result = transformAdLocationData([], TARGETING_TABS.GEOTARGETING, '30d')
            expect(result).toHaveLength(0)
        })

        it('should return empty array when no data matches targeting type', () => {
            const now = new Date('2025-01-15T12:00:00.000Z')
            vi.setSystemTime(now)

            const tenDaysAgo = subDays(startOfDay(now), 10)

            const input: ClientReportingGeo[] = [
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

            const result = transformAdLocationData(input, TARGETING_TABS.GEOTARGETING, '30d')

            expect(result).toHaveLength(0)
        })

        it('should return empty array when all entities are outside the period', () => {
            const now = new Date('2025-01-15T12:00:00.000Z')
            vi.setSystemTime(now)

            const thirtyOneDaysAgo = subDays(startOfDay(now), 31)

            const input: ClientReportingGeo[] = [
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

            const result = transformAdLocationData(input, TARGETING_TABS.GEOTARGETING, '30d')

            expect(result).toHaveLength(0)
        })

        it('should return empty array when all entities have zero impressions', () => {
            const now = new Date('2025-01-15T12:00:00.000Z')
            vi.setSystemTime(now)

            const tenDaysAgo = subDays(startOfDay(now), 10)

            const input: ClientReportingGeo[] = [
                {
                    id: '1',
                    city: 'Seattle',
                    state: 'WA',
                    geo_clicks: 0,
                    impressions: 0,
                    day: tenDaysAgo.toISOString(),
                    tactic: 'Local',
                },
            ]

            const result = transformAdLocationData(input, TARGETING_TABS.GEOTARGETING, '30d')

            expect(result).toHaveLength(0)
        })
    })

    describe('Integration Test', () => {
        it('should handle complete flow: filter by tactic, filter by period, group, filter zero impressions, sort, limit to 10, and map', () => {
            const now = new Date('2025-01-15T12:00:00.000Z')
            vi.setSystemTime(now)

            const tenDaysAgo = subDays(startOfDay(now), 10)
            const thirtyOneDaysAgo = subDays(startOfDay(now), 31)

            const input: ClientReportingGeo[] = [
                // Local tactic, within period, with impressions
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
                    city: 'Seattle',
                    state: 'WA',
                    geo_clicks: 200,
                    impressions: 2000,
                    day: tenDaysAgo.toISOString(),
                    tactic: 'Local',
                },
                // Local tactic, outside period
                {
                    id: '3',
                    city: 'San Francisco',
                    state: 'CA',
                    geo_clicks: 300,
                    impressions: 3000,
                    day: thirtyOneDaysAgo.toISOString(),
                    tactic: 'Local',
                },
                // RTG tactic, within period (should be filtered out)
                {
                    id: '4',
                    city: 'Los Angeles',
                    state: 'CA',
                    geo_clicks: 400,
                    impressions: 4000,
                    day: tenDaysAgo.toISOString(),
                    tactic: 'RTG',
                },
                // Local tactic, zero impressions (should be filtered out)
                {
                    id: '5',
                    city: 'Portland',
                    state: 'OR',
                    geo_clicks: 0,
                    impressions: 0,
                    day: tenDaysAgo.toISOString(),
                    tactic: 'Local',
                },
            ]

            const result = transformAdLocationData(input, TARGETING_TABS.GEOTARGETING, '30d')

            // Should have only Seattle (grouped) with aggregated values
            expect(result).toHaveLength(1)
            expect(result[0].city_name).toBe('Seattle')
            expect(result[0].region_name).toBe('WA')
            expect(result[0].impressions).toBe(3000) // 1000 + 2000
            expect(result[0].clicks).toBe(300) // 100 + 200
        })
    })
})
