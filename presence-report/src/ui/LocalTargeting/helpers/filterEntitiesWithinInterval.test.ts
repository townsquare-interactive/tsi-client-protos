import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { filterEntitiesWithinInterval } from './filterEntitiesWithinInterval'
import { subDays, subMonths, endOfDay, startOfDay, startOfMonth } from 'date-fns'

type TestEntity = {
    day: string
    city?: string
    impressions?: number
}

describe('filterEntitiesWithinInterval', () => {
    beforeEach(() => {
        vi.useFakeTimers()
    })

    afterEach(() => {
        vi.useRealTimers()
    })

    it('should return an empty array when given an empty array', () => {
        const result = filterEntitiesWithinInterval<TestEntity>([], '30d')
        expect(result).toHaveLength(0)
    })

    it('should filter entities within 30d period', () => {
        const now = new Date('2025-01-15T12:00:00.000Z')
        vi.setSystemTime(now)

        const twentyDaysAgo = subDays(startOfDay(now), 20)
        const tenDaysAgo = subDays(startOfDay(now), 10)
        const thirtyOneDaysAgo = subDays(startOfDay(now), 31)

        const input: TestEntity[] = [
            {
                day: twentyDaysAgo.toISOString(),
                city: 'Seattle',
            },
            {
                day: tenDaysAgo.toISOString(),
                city: 'San Francisco',
            },
            {
                day: thirtyOneDaysAgo.toISOString(),
                city: 'Los Angeles',
            },
        ]

        const result = filterEntitiesWithinInterval(input, '30d')

        expect(result).toHaveLength(2)
        expect(result[0].city).toBe('Seattle')
        expect(result[1].city).toBe('San Francisco')
    })

    it('should filter entities within 6m period', () => {
        const now = new Date('2025-01-15T12:00:00.000Z')
        vi.setSystemTime(now)

        const endDate = startOfMonth(now)
        const threeMonthsAgo = subMonths(endDate, 3)
        const fiveMonthsAgo = subMonths(endDate, 5)
        const sevenMonthsAgo = subMonths(endDate, 7)

        const input: TestEntity[] = [
            {
                day: threeMonthsAgo.toISOString(),
                city: 'Seattle',
            },
            {
                day: fiveMonthsAgo.toISOString(),
                city: 'San Francisco',
            },
            {
                day: sevenMonthsAgo.toISOString(),
                city: 'Los Angeles',
            },
        ]

        const result = filterEntitiesWithinInterval(input, '6m')

        expect(result).toHaveLength(2)
        expect(result[0].city).toBe('Seattle')
        expect(result[1].city).toBe('San Francisco')
    })

    it('should exclude entities without day property', () => {
        const now = new Date('2025-01-15T12:00:00.000Z')
        vi.setSystemTime(now)

        const tenDaysAgo = subDays(startOfDay(now), 10)

        const input: TestEntity[] = [
            {
                day: tenDaysAgo.toISOString(),
                city: 'Seattle',
            },
            {
                day: '',
                city: 'San Francisco',
            },
            {
                day: '',
                city: 'Los Angeles',
            },
        ]

        const result = filterEntitiesWithinInterval(input, '30d')

        expect(result).toHaveLength(1)
        expect(result[0].city).toBe('Seattle')
    })

    it('should include entities on the start boundary date', () => {
        const now = new Date('2025-01-15T12:00:00.000Z')
        vi.setSystemTime(now)

        const endDate = endOfDay(now)
        const startDate = subDays(startOfDay(endDate), 30)

        const input: TestEntity[] = [
            {
                day: startDate.toISOString(),
                city: 'Seattle',
            },
        ]

        const result = filterEntitiesWithinInterval(input, '30d')

        expect(result).toHaveLength(1)
        expect(result[0].city).toBe('Seattle')
    })

    it('should include entities on the end boundary date', () => {
        const now = new Date('2025-01-15T12:00:00.000Z')
        vi.setSystemTime(now)

        const endDate = endOfDay(now)

        const input: TestEntity[] = [
            {
                day: endDate.toISOString(),
                city: 'Seattle',
            },
        ]

        const result = filterEntitiesWithinInterval(input, '30d')

        expect(result).toHaveLength(1)
        expect(result[0].city).toBe('Seattle')
    })

    it('should exclude entities before the start date', () => {
        const now = new Date('2025-01-15T12:00:00.000Z')
        vi.setSystemTime(now)

        const endDate = endOfDay(now)
        const startDate = subDays(startOfDay(endDate), 30)
        const beforeStart = subDays(startDate, 1)

        const input: TestEntity[] = [
            {
                day: beforeStart.toISOString(),
                city: 'Seattle',
            },
        ]

        const result = filterEntitiesWithinInterval(input, '30d')

        expect(result).toHaveLength(0)
    })

    it('should exclude entities after the end date', () => {
        const now = new Date('2025-01-15T12:00:00.000Z')
        vi.setSystemTime(now)

        const endDate = endOfDay(now)
        const afterEnd = new Date(endDate.getTime() + 1000)

        const input: TestEntity[] = [
            {
                day: afterEnd.toISOString(),
                city: 'Seattle',
            },
        ]

        const result = filterEntitiesWithinInterval(input, '30d')

        expect(result).toHaveLength(0)
    })

    it('should preserve additional properties in filtered entities', () => {
        const now = new Date('2025-01-15T12:00:00.000Z')
        vi.setSystemTime(now)

        const tenDaysAgo = subDays(startOfDay(now), 10)

        const input: TestEntity[] = [
            {
                day: tenDaysAgo.toISOString(),
                city: 'Seattle',
                impressions: 1000,
            },
        ]

        const result = filterEntitiesWithinInterval(input, '30d')

        expect(result).toHaveLength(1)
        expect(result[0]).toMatchObject({
            day: tenDaysAgo.toISOString(),
            city: 'Seattle',
            impressions: 1000,
        })
    })

    it('should handle mixed valid and invalid dates', () => {
        const now = new Date('2025-01-15T12:00:00.000Z')
        vi.setSystemTime(now)

        const tenDaysAgo = subDays(startOfDay(now), 10)
        const thirtyOneDaysAgo = subDays(startOfDay(now), 31)

        const input: TestEntity[] = [
            {
                day: tenDaysAgo.toISOString(),
                city: 'Seattle',
            },
            {
                day: '',
                city: 'San Francisco',
            },
            {
                day: thirtyOneDaysAgo.toISOString(),
                city: 'Los Angeles',
            },
            {
                day: now.toISOString(),
                city: 'New York',
            },
        ]

        const result = filterEntitiesWithinInterval(input, '30d')

        expect(result).toHaveLength(2)
        expect(result[0].city).toBe('Seattle')
        expect(result[1].city).toBe('New York')
    })

    it('should return empty array when all entities are outside the interval', () => {
        const now = new Date('2025-01-15T12:00:00.000Z')
        vi.setSystemTime(now)

        const thirtyOneDaysAgo = subDays(startOfDay(now), 31)
        const thirtyTwoDaysAgo = subDays(startOfDay(now), 32)

        const input: TestEntity[] = [
            {
                day: thirtyOneDaysAgo.toISOString(),
                city: 'Seattle',
            },
            {
                day: thirtyTwoDaysAgo.toISOString(),
                city: 'San Francisco',
            },
        ]

        const result = filterEntitiesWithinInterval(input, '30d')

        expect(result).toHaveLength(0)
    })
})
