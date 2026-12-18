import { describe, it, expect } from 'vitest'
import { groupGeoEntities } from './groupGeoEntities'
import type { ClientReportingGeo } from '../hooks/useGetLocalTargetingData/mock'

describe('groupGeoEntities', () => {
    it('should return an empty array when given an empty array', () => {
        const result = groupGeoEntities([])
        expect(result).toEqual([])
    })

    it('should return the same array when there are no duplicates', () => {
        const input: ClientReportingGeo[] = [
            {
                id: '1',
                city: 'Seattle',
                state: 'WA',
                geo_clicks: 290,
                impressions: 7200,
                day: '2025-09-19T00:00:00.000Z',
                tactic: 'Local',
            },
            {
                id: '2',
                city: 'San Francisco',
                state: 'CA',
                geo_clicks: 320,
                impressions: 8900,
                day: '2025-09-19T00:00:00.000Z',
                tactic: 'Local',
            },
        ]

        const result = groupGeoEntities(input)

        expect(result).toHaveLength(2)
        expect(result).toEqual([
            {
                city: 'Seattle',
                state: 'WA',
                clicks: 290,
                impressions: 7200,
            },
            {
                city: 'San Francisco',
                state: 'CA',
                clicks: 320,
                impressions: 8900,
            },
        ])
    })

    it('should aggregate impressions and clicks for duplicate city+state pairs', () => {
        const input: ClientReportingGeo[] = [
            {
                id: '1',
                city: 'Los Angeles',
                state: 'CA',
                geo_clicks: 100,
                impressions: 1000,
                day: '2025-09-19T00:00:00.000Z',
                tactic: 'Local',
            },
            {
                id: '2',
                city: 'Los Angeles',
                state: 'CA',
                geo_clicks: 50,
                impressions: 500,
                day: '2025-09-20T00:00:00.000Z',
                tactic: 'Local',
            },
        ]

        const result = groupGeoEntities(input)

        expect(result).toHaveLength(1)
        expect(result[0]).toEqual({
            city: 'Los Angeles',
            state: 'CA',
            clicks: 150,
            impressions: 1500,
        })
    })

    it('should aggregate multiple duplicate entries correctly', () => {
        const input: ClientReportingGeo[] = [
            {
                id: '1',
                city: 'New York',
                state: 'NY',
                geo_clicks: 100,
                impressions: 1000,
                day: '2025-09-19T00:00:00.000Z',
                tactic: 'Local',
            },
            {
                id: '2',
                city: 'New York',
                state: 'NY',
                geo_clicks: 200,
                impressions: 2000,
                day: '2025-09-20T00:00:00.000Z',
                tactic: 'Local',
            },
            {
                id: '3',
                city: 'New York',
                state: 'NY',
                geo_clicks: 300,
                impressions: 3000,
                day: '2025-09-21T00:00:00.000Z',
                tactic: 'Local',
            },
        ]

        const result = groupGeoEntities(input)

        expect(result).toHaveLength(1)
        expect(result[0]).toEqual({
            city: 'New York',
            state: 'NY',
            clicks: 600,
            impressions: 6000,
        })
    })

    it('should treat same city in different states as separate entries', () => {
        const input: ClientReportingGeo[] = [
            {
                id: '1',
                city: 'Portland',
                state: 'OR',
                geo_clicks: 100,
                impressions: 1000,
                day: '2025-09-19T00:00:00.000Z',
                tactic: 'Local',
            },
            {
                id: '2',
                city: 'Portland',
                state: 'ME',
                geo_clicks: 50,
                impressions: 500,
                day: '2025-09-19T00:00:00.000Z',
                tactic: 'Local',
            },
        ]

        const result = groupGeoEntities(input)

        expect(result).toHaveLength(2)
        expect(result).toEqual(
            expect.arrayContaining([
                {
                    city: 'Portland',
                    state: 'OR',
                    clicks: 100,
                    impressions: 1000,
                },
                {
                    city: 'Portland',
                    state: 'ME',
                    clicks: 50,
                    impressions: 500,
                },
            ])
        )
    })

    it('should handle mixed unique and duplicate entries', () => {
        const input: ClientReportingGeo[] = [
            {
                id: '1',
                city: 'Seattle',
                state: 'WA',
                geo_clicks: 290,
                impressions: 7200,
                day: '2025-09-19T00:00:00.000Z',
                tactic: 'Local',
            },
            {
                id: '2',
                city: 'San Francisco',
                state: 'CA',
                geo_clicks: 320,
                impressions: 8900,
                day: '2025-09-19T00:00:00.000Z',
                tactic: 'Local',
            },
            {
                id: '3',
                city: 'Los Angeles',
                state: 'CA',
                geo_clicks: 450,
                impressions: 12500,
                day: '2025-09-19T00:00:00.000Z',
                tactic: 'Local',
            },
            {
                id: '4',
                city: 'Los Angeles',
                state: 'CA',
                geo_clicks: 100,
                impressions: 2500,
                day: '2025-09-20T00:00:00.000Z',
                tactic: 'Local',
            },
        ]

        const result = groupGeoEntities(input)

        expect(result).toHaveLength(3)

        const losAngeles = result.find((geo) => geo.city === 'Los Angeles' && geo.state === 'CA')
        expect(losAngeles).toEqual({
            city: 'Los Angeles',
            state: 'CA',
            clicks: 550,
            impressions: 15000,
        })

        const seattle = result.find((geo) => geo.city === 'Seattle')
        expect(seattle).toEqual({
            city: 'Seattle',
            state: 'WA',
            clicks: 290,
            impressions: 7200,
        })

        const sanFrancisco = result.find((geo) => geo.city === 'San Francisco')
        expect(sanFrancisco).toEqual({
            city: 'San Francisco',
            state: 'CA',
            clicks: 320,
            impressions: 8900,
        })
    })

    it('should handle zero values correctly', () => {
        const input: ClientReportingGeo[] = [
            {
                id: '1',
                city: 'Austin',
                state: 'TX',
                geo_clicks: 0,
                impressions: 0,
                day: '2025-09-19T00:00:00.000Z',
                tactic: 'Local',
            },
            {
                id: '2',
                city: 'Austin',
                state: 'TX',
                geo_clicks: 100,
                impressions: 1000,
                day: '2025-09-20T00:00:00.000Z',
                tactic: 'Local',
            },
        ]

        const result = groupGeoEntities(input)

        expect(result).toHaveLength(1)
        expect(result[0]).toEqual({
            city: 'Austin',
            state: 'TX',
            clicks: 100,
            impressions: 1000,
        })
    })

    it('should return empty array when given null', () => {
        const result = groupGeoEntities(null as unknown as ClientReportingGeo[])
        expect(result).toHaveLength(0)
    })

    it('should return empty array when given undefined', () => {
        const result = groupGeoEntities(undefined as unknown as ClientReportingGeo[])
        expect(result).toHaveLength(0)
    })

    it('should not mutate the original array', () => {
        const input: ClientReportingGeo[] = [
            {
                id: '1',
                city: 'Seattle',
                state: 'WA',
                geo_clicks: 290,
                impressions: 7200,
                day: '2025-09-19T00:00:00.000Z',
                tactic: 'Local',
            },
            {
                id: '2',
                city: 'Seattle',
                state: 'WA',
                geo_clicks: 100,
                impressions: 1000,
                day: '2025-09-20T00:00:00.000Z',
                tactic: 'Local',
            },
        ]

        const originalLength = input.length
        const originalFirst = { ...input[0] }
        const originalSecond = { ...input[1] }

        const result = groupGeoEntities(input)

        expect(input.length).toBe(originalLength)
        expect(input[0]).toEqual(originalFirst)
        expect(input[1]).toEqual(originalSecond)
        expect(result).toHaveLength(1)
    })

    it('should handle different tactics correctly (grouping by city+state only)', () => {
        const input: ClientReportingGeo[] = [
            {
                id: '1',
                city: 'Seattle',
                state: 'WA',
                geo_clicks: 100,
                impressions: 1000,
                day: '2025-09-19T00:00:00.000Z',
                tactic: 'Local',
            },
            {
                id: '2',
                city: 'Seattle',
                state: 'WA',
                geo_clicks: 200,
                impressions: 2000,
                day: '2025-09-20T00:00:00.000Z',
                tactic: 'RTG',
            },
        ]

        const result = groupGeoEntities(input)

        expect(result).toHaveLength(1)
        expect(result[0]).toEqual({
            city: 'Seattle',
            state: 'WA',
            clicks: 300,
            impressions: 3000,
        })
    })

    it('should handle large numbers correctly', () => {
        const input: ClientReportingGeo[] = [
            {
                id: '1',
                city: 'New York',
                state: 'NY',
                geo_clicks: 1000000,
                impressions: 50000000,
                day: '2025-09-19T00:00:00.000Z',
                tactic: 'Local',
            },
            {
                id: '2',
                city: 'New York',
                state: 'NY',
                geo_clicks: 2000000,
                impressions: 100000000,
                day: '2025-09-20T00:00:00.000Z',
                tactic: 'Local',
            },
        ]

        const result = groupGeoEntities(input)

        expect(result).toHaveLength(1)
        expect(result[0]).toEqual({
            city: 'New York',
            state: 'NY',
            clicks: 3000000,
            impressions: 150000000,
        })
    })

    it('should handle single entry', () => {
        const input: ClientReportingGeo[] = [
            {
                id: '1',
                city: 'Seattle',
                state: 'WA',
                geo_clicks: 290,
                impressions: 7200,
                day: '2025-09-19T00:00:00.000Z',
                tactic: 'Local',
            },
        ]

        const result = groupGeoEntities(input)

        expect(result).toHaveLength(1)
        expect(result[0]).toEqual({
            city: 'Seattle',
            state: 'WA',
            clicks: 290,
            impressions: 7200,
        })
    })

    it('should preserve city and state values correctly', () => {
        const input: ClientReportingGeo[] = [
            {
                id: '1',
                city: 'Los Angeles',
                state: 'CA',
                geo_clicks: 100,
                impressions: 1000,
                day: '2025-09-19T00:00:00.000Z',
                tactic: 'Local',
            },
            {
                id: '2',
                city: 'Los Angeles',
                state: 'CA',
                geo_clicks: 50,
                impressions: 500,
                day: '2025-09-20T00:00:00.000Z',
                tactic: 'Local',
            },
        ]

        const result = groupGeoEntities(input)

        expect(result).toHaveLength(1)
        expect(result[0].city).toBe('Los Angeles')
        expect(result[0].state).toBe('CA')
    })
})
