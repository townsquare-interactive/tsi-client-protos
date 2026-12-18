import { describe, it, expect, beforeEach, vi, afterEach } from 'vitest'
import { getTopGeo } from './getTopGeo'
import { mockClientReportingGeos } from '../hooks/useGetLocalTargetingData/mock'
import type { ClientReportingGeo } from '../hooks/useGetLocalTargetingData/mock'

describe('getTopGeo', () => {
    beforeEach(() => {
        // Mock current date to September 19, 2025 to match mock data dates
        vi.useFakeTimers()
        vi.setSystemTime(new Date('2025-09-19T12:00:00.000Z'))
    })

    afterEach(() => {
        vi.useRealTimers()
    })

    it('should return the top geo based on highest impressions', () => {
        const result = getTopGeo(mockClientReportingGeos)

        // Based on impressions first, clicks as tiebreaker:
        // Seattle: 7200 impressions, 290 clicks
        // San Francisco: 8900 impressions, 320 clicks
        // Los Angeles: 12500 impressions, 450 clicks
        // New York: 15200 impressions, 580 clicks (highest impressions)
        // Chicago: 10200 impressions, 420 clicks

        expect(result.title).toBe('New York, NY')
        expect(result.impressions).toBe(15200)
        expect(result.clicks).toBe(580)
    })

    it('should format title as "City, State"', () => {
        const result = getTopGeo(mockClientReportingGeos)

        expect(result.title).toMatch(/^[A-Za-z\s]+,\s[A-Z]{2}$/)
    })

    it('should return N/A values for empty array', () => {
        const result = getTopGeo([])

        expect(result.title).toBe('N/A')
        expect(result.impressions).toBe('N/A')
        expect(result.clicks).toBe('N/A')
    })

    it('should return N/A values for undefined input', () => {
        const result = getTopGeo(undefined)

        expect(result.title).toBe('N/A')
        expect(result.impressions).toBe('N/A')
        expect(result.clicks).toBe('N/A')
    })

    it('should handle single geo entry', () => {
        const singleGeo: ClientReportingGeo[] = [
            {
                id: 'test-id',
                city: 'Austin',
                state: 'TX',
                geo_clicks: 100,
                impressions: 2000,
                day: '2025-09-19T00:00:00.000Z',
                tactic: 'Local',
            },
        ]

        const result = getTopGeo(singleGeo)

        expect(result.title).toBe('Austin, TX')
        expect(result.impressions).toBe(2000)
        expect(result.clicks).toBe(100)
    })

    it('should prioritize impressions over clicks', () => {
        const testGeos: ClientReportingGeo[] = [
            {
                id: 'high-impressions',
                city: 'City A',
                state: 'CA',
                geo_clicks: 10,
                impressions: 20000, // Higher impressions
                day: '2025-09-19T00:00:00.000Z',
                tactic: 'Local',
            },
            {
                id: 'high-clicks',
                city: 'City B',
                state: 'NY',
                geo_clicks: 200, // Higher clicks but lower impressions
                impressions: 5000,
                day: '2025-09-19T00:00:00.000Z',
                tactic: 'Local',
            },
        ]

        const result = getTopGeo(testGeos)

        // City A should win because it has higher impressions
        expect(result.title).toBe('City A, CA')
        expect(result.impressions).toBe(20000)
        expect(result.clicks).toBe(10)
    })

    it('should use clicks as tiebreaker when impressions are equal', () => {
        const testGeos: ClientReportingGeo[] = [
            {
                id: 'equal-impressions-low-clicks',
                city: 'City E',
                state: 'TX',
                geo_clicks: 100, // Lower clicks
                impressions: 10000, // Same impressions
                day: '2025-09-19T00:00:00.000Z',
                tactic: 'Local',
            },
            {
                id: 'equal-impressions-high-clicks',
                city: 'City F',
                state: 'CA',
                geo_clicks: 300, // Higher clicks
                impressions: 10000, // Same impressions
                day: '2025-09-19T00:00:00.000Z',
                tactic: 'Local',
            },
        ]

        const result = getTopGeo(testGeos)

        // City F should win because impressions are equal but it has more clicks
        expect(result.title).toBe('City F, CA')
        expect(result.impressions).toBe(10000)
        expect(result.clicks).toBe(300)
    })

    it('should handle geos with zero values', () => {
        const testGeos: ClientReportingGeo[] = [
            {
                id: 'zero-values',
                city: 'City C',
                state: 'FL',
                geo_clicks: 0,
                impressions: 0,
                day: '2025-09-19T00:00:00.000Z',
                tactic: 'Local',
            },
            {
                id: 'some-values',
                city: 'City D',
                state: 'TX',
                geo_clicks: 5,
                impressions: 250,
                day: '2025-09-19T00:00:00.000Z',
                tactic: 'Local',
            },
        ]

        const result = getTopGeo(testGeos)

        expect(result.title).toBe('City D, TX')
        expect(result.impressions).toBe(250)
        expect(result.clicks).toBe(5)
    })

    it('should aggregate duplicate city+state entries before finding top geo', () => {
        const testGeos: ClientReportingGeo[] = [
            {
                id: '1',
                city: 'Los Angeles',
                state: 'CA',
                geo_clicks: 100,
                impressions: 5000,
                day: '2025-09-10T00:00:00.000Z', // 9 days ago
                tactic: 'Local',
            },
            {
                id: '2',
                city: 'Los Angeles',
                state: 'CA',
                geo_clicks: 200,
                impressions: 8000,
                day: '2025-09-15T00:00:00.000Z', // 4 days ago
                tactic: 'Local',
            },
            {
                id: '3',
                city: 'Seattle',
                state: 'WA',
                geo_clicks: 150,
                impressions: 10000,
                day: '2025-09-19T00:00:00.000Z', // today
                tactic: 'Local',
            },
        ]

        const result = getTopGeo(testGeos)

        // Los Angeles should be aggregated: 300 clicks, 13000 impressions
        // Seattle: 150 clicks, 10000 impressions
        // Los Angeles should win with 13000 impressions
        expect(result.title).toBe('Los Angeles, CA')
        expect(result.impressions).toBe(13000)
        expect(result.clicks).toBe(300)
    })

    it('should aggregate multiple duplicate entries and select the top one', () => {
        const testGeos: ClientReportingGeo[] = [
            {
                id: '1',
                city: 'New York',
                state: 'NY',
                geo_clicks: 100,
                impressions: 3000,
                day: '2025-09-19T00:00:00.000Z',
                tactic: 'Local',
            },
            {
                id: '2',
                city: 'New York',
                state: 'NY',
                geo_clicks: 150,
                impressions: 4000,
                day: '2025-09-20T00:00:00.000Z',
                tactic: 'Local',
            },
            {
                id: '3',
                city: 'New York',
                state: 'NY',
                geo_clicks: 250,
                impressions: 5000,
                day: '2025-09-21T00:00:00.000Z',
                tactic: 'Local',
            },
            {
                id: '4',
                city: 'Chicago',
                state: 'IL',
                geo_clicks: 600,
                impressions: 15000,
                day: '2025-09-19T00:00:00.000Z',
                tactic: 'Local',
            },
        ]

        const result = getTopGeo(testGeos)

        // New York aggregated: 500 clicks, 12000 impressions
        // Chicago: 600 clicks, 15000 impressions
        // Chicago should win
        expect(result.title).toBe('Chicago, IL')
        expect(result.impressions).toBe(15000)
        expect(result.clicks).toBe(600)
    })

    it('should handle all duplicate entries for same city+state', () => {
        const testGeos: ClientReportingGeo[] = [
            {
                id: '1',
                city: 'Miami',
                state: 'FL',
                geo_clicks: 50,
                impressions: 1000,
                day: '2025-09-10T00:00:00.000Z', // 9 days ago
                tactic: 'Local',
            },
            {
                id: '2',
                city: 'Miami',
                state: 'FL',
                geo_clicks: 75,
                impressions: 1500,
                day: '2025-09-15T00:00:00.000Z', // 4 days ago
                tactic: 'Local',
            },
            {
                id: '3',
                city: 'Miami',
                state: 'FL',
                geo_clicks: 125,
                impressions: 2500,
                day: '2025-09-19T00:00:00.000Z', // today
                tactic: 'Local',
            },
        ]

        const result = getTopGeo(testGeos)

        // All Miami entries aggregated: 250 clicks, 5000 impressions
        expect(result.title).toBe('Miami, FL')
        expect(result.impressions).toBe(5000)
        expect(result.clicks).toBe(250)
    })

    it('should aggregate duplicates and use clicks as tiebreaker when aggregated impressions are equal', () => {
        const testGeos: ClientReportingGeo[] = [
            {
                id: '1',
                city: 'Boston',
                state: 'MA',
                geo_clicks: 100,
                impressions: 3000,
                day: '2025-09-10T00:00:00.000Z', // 9 days ago
                tactic: 'Local',
            },
            {
                id: '2',
                city: 'Boston',
                state: 'MA',
                geo_clicks: 100,
                impressions: 2000,
                day: '2025-09-15T00:00:00.000Z', // 4 days ago
                tactic: 'Local',
            },
            {
                id: '3',
                city: 'Denver',
                state: 'CO',
                geo_clicks: 150,
                impressions: 2500,
                day: '2025-09-12T00:00:00.000Z', // 7 days ago
                tactic: 'Local',
            },
            {
                id: '4',
                city: 'Denver',
                state: 'CO',
                geo_clicks: 150,
                impressions: 2500,
                day: '2025-09-17T00:00:00.000Z', // 2 days ago
                tactic: 'Local',
            },
        ]

        const result = getTopGeo(testGeos)

        // Boston aggregated: 200 clicks, 5000 impressions
        // Denver aggregated: 300 clicks, 5000 impressions
        // Both have same impressions, Denver has more clicks
        expect(result.title).toBe('Denver, CO')
        expect(result.impressions).toBe(5000)
        expect(result.clicks).toBe(300)
    })

    it('should treat same city in different states as separate when finding top geo', () => {
        const testGeos: ClientReportingGeo[] = [
            {
                id: '1',
                city: 'Portland',
                state: 'OR',
                geo_clicks: 100,
                impressions: 4000,
                day: '2025-09-10T00:00:00.000Z', // 9 days ago
                tactic: 'Local',
            },
            {
                id: '2',
                city: 'Portland',
                state: 'OR',
                geo_clicks: 100,
                impressions: 4000,
                day: '2025-09-15T00:00:00.000Z', // 4 days ago
                tactic: 'Local',
            },
            {
                id: '3',
                city: 'Portland',
                state: 'ME',
                geo_clicks: 50,
                impressions: 1000,
                day: '2025-09-19T00:00:00.000Z', // today
                tactic: 'Local',
            },
        ]

        const result = getTopGeo(testGeos)

        // Portland, OR aggregated: 200 clicks, 8000 impressions
        // Portland, ME: 50 clicks, 1000 impressions
        // Portland, OR should win
        expect(result.title).toBe('Portland, OR')
        expect(result.impressions).toBe(8000)
        expect(result.clicks).toBe(200)
    })

    describe('30-day filtering', () => {
        beforeEach(() => {
            // Mock current date to November 30, 2025
            vi.useFakeTimers()
            vi.setSystemTime(new Date('2025-11-30T12:00:00.000Z'))
        })

        afterEach(() => {
            vi.useRealTimers()
        })

        it('should exclude items older than 30 days when finding top geo', () => {
            const testGeos: ClientReportingGeo[] = [
                {
                    id: '1',
                    city: 'Old City',
                    state: 'CA',
                    geo_clicks: 1000,
                    impressions: 50000, // Highest impressions but old data
                    day: '2025-09-15T00:00:00.000Z', // 76 days ago - should be excluded
                    tactic: 'Local',
                },
                {
                    id: '2',
                    city: 'Recent City',
                    state: 'NY',
                    geo_clicks: 500,
                    impressions: 20000, // Lower impressions but recent
                    day: '2025-11-15T00:00:00.000Z', // 15 days ago - should be included
                    tactic: 'Local',
                },
                {
                    id: '3',
                    city: 'Another Old',
                    state: 'TX',
                    geo_clicks: 800,
                    impressions: 40000,
                    day: '2025-10-01T00:00:00.000Z', // 60 days ago - should be excluded
                    tactic: 'Local',
                },
            ]

            const result = getTopGeo(testGeos)

            // Should return Recent City because old cities are filtered out
            expect(result.title).toBe('Recent City, NY')
            expect(result.impressions).toBe(20000)
            expect(result.clicks).toBe(500)
        })

        it('should include items from last 30 days when finding top geo', () => {
            const testGeos: ClientReportingGeo[] = [
                {
                    id: '1',
                    city: 'City A',
                    state: 'CA',
                    geo_clicks: 300,
                    impressions: 15000,
                    day: '2025-11-01T00:00:00.000Z', // 29 days ago - should be included
                    tactic: 'Local',
                },
                {
                    id: '2',
                    city: 'City B',
                    state: 'NY',
                    geo_clicks: 500,
                    impressions: 25000, // Highest in last 30 days
                    day: '2025-11-20T00:00:00.000Z', // 10 days ago - should be included
                    tactic: 'Local',
                },
                {
                    id: '3',
                    city: 'City C',
                    state: 'TX',
                    geo_clicks: 200,
                    impressions: 10000,
                    day: '2025-11-30T00:00:00.000Z', // Today - should be included
                    tactic: 'Local',
                },
            ]

            const result = getTopGeo(testGeos)

            expect(result.title).toBe('City B, NY')
            expect(result.impressions).toBe(25000)
            expect(result.clicks).toBe(500)
        })

        it('should return N/A when all items are older than 30 days', () => {
            const testGeos: ClientReportingGeo[] = [
                {
                    id: '1',
                    city: 'Old City 1',
                    state: 'CA',
                    geo_clicks: 1000,
                    impressions: 50000,
                    day: '2025-09-01T00:00:00.000Z', // 90 days ago
                    tactic: 'Local',
                },
                {
                    id: '2',
                    city: 'Old City 2',
                    state: 'NY',
                    geo_clicks: 800,
                    impressions: 40000,
                    day: '2025-08-15T00:00:00.000Z', // 107 days ago
                    tactic: 'Local',
                },
            ]

            const result = getTopGeo(testGeos)

            expect(result.title).toBe('N/A')
            expect(result.impressions).toBe('N/A')
            expect(result.clicks).toBe('N/A')
        })

        it('should aggregate duplicates within 30 days and exclude old duplicates', () => {
            const testGeos: ClientReportingGeo[] = [
                {
                    id: '1',
                    city: 'Los Angeles',
                    state: 'CA',
                    geo_clicks: 100,
                    impressions: 5000,
                    day: '2025-09-01T00:00:00.000Z', // 90 days ago - should be excluded
                    tactic: 'Local',
                },
                {
                    id: '2',
                    city: 'Los Angeles',
                    state: 'CA',
                    geo_clicks: 200,
                    impressions: 8000,
                    day: '2025-11-15T00:00:00.000Z', // 15 days ago - should be included
                    tactic: 'Local',
                },
                {
                    id: '3',
                    city: 'Los Angeles',
                    state: 'CA',
                    geo_clicks: 150,
                    impressions: 7000,
                    day: '2025-11-20T00:00:00.000Z', // 10 days ago - should be included
                    tactic: 'Local',
                },
                {
                    id: '4',
                    city: 'Seattle',
                    state: 'WA',
                    geo_clicks: 300,
                    impressions: 10000,
                    day: '2025-11-25T00:00:00.000Z', // 5 days ago - should be included
                    tactic: 'Local',
                },
            ]

            const result = getTopGeo(testGeos)

            // Los Angeles recent entries: 350 clicks, 15000 impressions (aggregated)
            // Seattle: 300 clicks, 10000 impressions
            // Los Angeles should win with 15000 impressions
            expect(result.title).toBe('Los Angeles, CA')
            expect(result.impressions).toBe(15000)
            expect(result.clicks).toBe(350)
        })

        it('should include items from exactly 30 days ago', () => {
            const testGeos: ClientReportingGeo[] = [
                {
                    id: '1',
                    city: 'Boundary City',
                    state: 'CA',
                    geo_clicks: 400,
                    impressions: 18000,
                    day: '2025-10-31T00:00:00.000Z', // Exactly 30 days ago - should be included
                    tactic: 'Local',
                },
                {
                    id: '2',
                    city: 'Recent City',
                    state: 'NY',
                    geo_clicks: 300,
                    impressions: 12000,
                    day: '2025-11-20T00:00:00.000Z', // 10 days ago - should be included
                    tactic: 'Local',
                },
                {
                    id: '3',
                    city: 'Too Old City',
                    state: 'TX',
                    geo_clicks: 500,
                    impressions: 25000,
                    day: '2025-10-30T00:00:00.000Z', // 31 days ago - should be excluded
                    tactic: 'Local',
                },
            ]

            const result = getTopGeo(testGeos)

            // Too Old City should be excluded, Boundary City should win
            expect(result.title).toBe('Boundary City, CA')
            expect(result.impressions).toBe(18000)
            expect(result.clicks).toBe(400)
        })

        it('should handle mixed old and recent data with duplicates', () => {
            const testGeos: ClientReportingGeo[] = [
                {
                    id: '1',
                    city: 'Boston',
                    state: 'MA',
                    geo_clicks: 500,
                    impressions: 20000,
                    day: '2025-09-01T00:00:00.000Z', // Old - excluded
                    tactic: 'Local',
                },
                {
                    id: '2',
                    city: 'Boston',
                    state: 'MA',
                    geo_clicks: 200,
                    impressions: 8000,
                    day: '2025-11-10T00:00:00.000Z', // Recent - included
                    tactic: 'Local',
                },
                {
                    id: '3',
                    city: 'Denver',
                    state: 'CO',
                    geo_clicks: 150,
                    impressions: 6000,
                    day: '2025-11-15T00:00:00.000Z', // Recent - included
                    tactic: 'Local',
                },
                {
                    id: '4',
                    city: 'Denver',
                    state: 'CO',
                    geo_clicks: 100,
                    impressions: 4000,
                    day: '2025-08-01T00:00:00.000Z', // Old - excluded
                    tactic: 'Local',
                },
            ]

            const result = getTopGeo(testGeos)

            // Boston recent: 200 clicks, 8000 impressions
            // Denver recent: 150 clicks, 6000 impressions
            // Boston should win
            expect(result.title).toBe('Boston, MA')
            expect(result.impressions).toBe(8000)
            expect(result.clicks).toBe(200)
        })
    })
})
