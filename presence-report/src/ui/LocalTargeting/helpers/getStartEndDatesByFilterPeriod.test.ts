import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { getStartEndDatesByFilterPeriod } from './getStartEndDatesByFilterPeriod'
import { endOfDay, startOfDay, startOfMonth, subDays, subMonths } from 'date-fns'
import type { PeriodFilterValue } from '@/helpers/filters/types'

describe('getStartEndDatesByFilterPeriod', () => {
    beforeEach(() => {
        vi.useFakeTimers()
    })

    afterEach(() => {
        vi.useRealTimers()
    })

    describe('30d period', () => {
        it('should return correct start and end dates for 30d period', () => {
            const now = new Date('2025-01-15T14:30:00.000Z')
            vi.setSystemTime(now)

            const result = getStartEndDatesByFilterPeriod('30d')

            const expectedEnd = endOfDay(now)
            const expectedStart = subDays(startOfDay(expectedEnd), 30)

            expect(result.end).toEqual(expectedEnd)
            expect(result.start).toEqual(expectedStart)
        })

        it('should return end date as end of current day', () => {
            const now = new Date('2025-01-15T14:30:00.000Z')
            vi.setSystemTime(now)

            const result = getStartEndDatesByFilterPeriod('30d')

            expect(result.end.getHours()).toBe(23)
            expect(result.end.getMinutes()).toBe(59)
            expect(result.end.getSeconds()).toBe(59)
            expect(result.end.getMilliseconds()).toBe(999)
        })

        it('should return start date as start of day 30 days ago', () => {
            const now = new Date('2025-01-15T14:30:00.000Z')
            vi.setSystemTime(now)

            const result = getStartEndDatesByFilterPeriod('30d')

            const expectedEnd = endOfDay(now)
            const expectedStart = subDays(startOfDay(expectedEnd), 30)

            expect(result.start.getHours()).toBe(0)
            expect(result.start.getMinutes()).toBe(0)
            expect(result.start.getSeconds()).toBe(0)
            expect(result.start.getMilliseconds()).toBe(0)
            expect(result.start).toEqual(expectedStart)
        })

        it('should handle different times of day correctly', () => {
            const now = new Date('2025-01-15T23:59:59.999Z')
            vi.setSystemTime(now)

            const result = getStartEndDatesByFilterPeriod('30d')

            const expectedEnd = endOfDay(now)
            const expectedStart = subDays(startOfDay(expectedEnd), 30)

            expect(result.end).toEqual(expectedEnd)
            expect(result.start).toEqual(expectedStart)
        })

        it('should handle month boundaries correctly', () => {
            const now = new Date('2025-02-01T12:00:00.000Z')
            vi.setSystemTime(now)

            const result = getStartEndDatesByFilterPeriod('30d')

            const expectedEnd = endOfDay(now)
            const expectedStart = subDays(startOfDay(expectedEnd), 30)

            expect(result.end).toEqual(expectedEnd)
            expect(result.start).toEqual(expectedStart)
            // Start date should be in January
            expect(result.start.getMonth()).toBe(0) // January is 0
        })
    })

    describe('6m period', () => {
        it('should return correct start and end dates for 6m period', () => {
            const now = new Date('2025-01-15T14:30:00.000Z')
            vi.setSystemTime(now)

            const result = getStartEndDatesByFilterPeriod('6m')

            const expectedEnd = startOfMonth(now)
            const expectedStart = subMonths(expectedEnd, 6)

            expect(result.end).toEqual(expectedEnd)
            expect(result.start).toEqual(expectedStart)
        })

        it('should return end date as start of current month', () => {
            const now = new Date('2025-01-15T14:30:00.000Z')
            vi.setSystemTime(now)

            const result = getStartEndDatesByFilterPeriod('6m')

            expect(result.end.getDate()).toBe(1)
            expect(result.end.getHours()).toBe(0)
            expect(result.end.getMinutes()).toBe(0)
            expect(result.end.getSeconds()).toBe(0)
            expect(result.end.getMilliseconds()).toBe(0)
            expect(result.end.getMonth()).toBe(0) // January
            expect(result.end.getFullYear()).toBe(2025)
        })

        it('should return start date as start of month 6 months ago', () => {
            const now = new Date('2025-01-15T14:30:00.000Z')
            vi.setSystemTime(now)

            const result = getStartEndDatesByFilterPeriod('6m')

            const expectedEnd = startOfMonth(now)
            const expectedStart = subMonths(expectedEnd, 6)

            expect(result.start.getDate()).toBe(1)
            expect(result.start.getHours()).toBe(0)
            expect(result.start.getMinutes()).toBe(0)
            expect(result.start.getSeconds()).toBe(0)
            expect(result.start.getMilliseconds()).toBe(0)
            expect(result.start).toEqual(expectedStart)
            // Start date should be 6 months before January = July 2024
            expect(result.start.getMonth()).toBe(6) // July is 6
            expect(result.start.getFullYear()).toBe(2024)
        })

        it('should handle year boundaries correctly', () => {
            const now = new Date('2025-02-15T12:00:00.000Z')
            vi.setSystemTime(now)

            const result = getStartEndDatesByFilterPeriod('6m')

            const expectedEnd = startOfMonth(now)
            const expectedStart = subMonths(expectedEnd, 6)

            expect(result.end).toEqual(expectedEnd)
            expect(result.start).toEqual(expectedStart)
            // Start date should be in August 2024
            expect(result.start.getMonth()).toBe(7) // August is 7
            expect(result.start.getFullYear()).toBe(2024)
        })

        it('should handle different days of month correctly', () => {
            const now = new Date('2025-03-31T23:59:59.999Z')
            vi.setSystemTime(now)

            const result = getStartEndDatesByFilterPeriod('6m')

            const expectedEnd = startOfMonth(now)
            const expectedStart = subMonths(expectedEnd, 6)

            expect(result.end).toEqual(expectedEnd)
            expect(result.start).toEqual(expectedStart)
            // End should be start of March (March 1st)
            expect(result.end.getDate()).toBe(1)
            expect(result.end.getMonth()).toBe(2) // March is 2
        })
    })

    describe('error handling', () => {
        it('should throw error for unsupported period', () => {
            expect(() => {
                getStartEndDatesByFilterPeriod('2m' as unknown as PeriodFilterValue)
            }).toThrow('Unsupported period: 2m')
        })

        it('should throw error for invalid period', () => {
            expect(() => {
                getStartEndDatesByFilterPeriod('invalid' as unknown as PeriodFilterValue)
            }).toThrow('Unsupported period: invalid')
        })

        it('should throw error for empty period', () => {
            expect(() => {
                getStartEndDatesByFilterPeriod('' as unknown as PeriodFilterValue)
            }).toThrow('Unsupported period: ')
        })
    })

    describe('date range validation', () => {
        it('should return start date before end date for 30d', () => {
            const now = new Date('2025-01-15T12:00:00.000Z')
            vi.setSystemTime(now)

            const result = getStartEndDatesByFilterPeriod('30d')

            expect(result.start.getTime()).toBeLessThan(result.end.getTime())
        })

        it('should return start date before end date for 6m', () => {
            const now = new Date('2025-01-15T12:00:00.000Z')
            vi.setSystemTime(now)

            const result = getStartEndDatesByFilterPeriod('6m')

            expect(result.start.getTime()).toBeLessThan(result.end.getTime())
        })

        it('should return exactly 30 days difference for 30d period', () => {
            const now = new Date('2025-01-15T12:00:00.000Z')
            vi.setSystemTime(now)

            const result = getStartEndDatesByFilterPeriod('30d')

            const diffInDays = Math.round((result.end.getTime() - result.start.getTime()) / (1000 * 60 * 60 * 24))
            // Should be approximately 30 days (allowing for day boundaries)
            expect(diffInDays).toBeGreaterThanOrEqual(29)
            expect(diffInDays).toBeLessThanOrEqual(31)
        })
    })
})
