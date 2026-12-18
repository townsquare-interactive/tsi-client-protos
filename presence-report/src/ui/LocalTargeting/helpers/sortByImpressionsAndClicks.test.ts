import { describe, it, expect } from 'vitest'
import { sortByImpressionsAndClicks } from './sortByImpressionsAndClicks'

type TestEntity = {
    impressions: number
    clicks: number
    device?: string
}

describe('sortByImpressionsAndClicks', () => {
    it('should return an empty array when given an empty array', () => {
        const result = sortByImpressionsAndClicks<TestEntity>([])
        expect(result).toHaveLength(0)
    })

    it('should sort by impressions descending (highest first)', () => {
        const input: TestEntity[] = [
            {
                impressions: 1000,
                clicks: 50,
                device: 'Mobile',
            },
            {
                impressions: 3000,
                clicks: 150,
                device: 'Desktop',
            },
            {
                impressions: 2000,
                clicks: 100,
                device: 'Tablet',
            },
        ]

        const result = sortByImpressionsAndClicks(input)

        expect(result).toHaveLength(3)
        expect(result[0].device).toBe('Desktop')
        expect(result[0].impressions).toBe(3000)
        expect(result[1].device).toBe('Tablet')
        expect(result[1].impressions).toBe(2000)
        expect(result[2].device).toBe('Mobile')
        expect(result[2].impressions).toBe(1000)
    })

    it('should sort by clicks descending when impressions are equal', () => {
        const input: TestEntity[] = [
            {
                impressions: 1000,
                clicks: 50,
                device: 'Mobile',
            },
            {
                impressions: 1000,
                clicks: 150,
                device: 'Desktop',
            },
            {
                impressions: 1000,
                clicks: 100,
                device: 'Tablet',
            },
        ]

        const result = sortByImpressionsAndClicks(input)

        expect(result).toHaveLength(3)
        expect(result[0].device).toBe('Desktop')
        expect(result[0].clicks).toBe(150)
        expect(result[1].device).toBe('Tablet')
        expect(result[1].clicks).toBe(100)
        expect(result[2].device).toBe('Mobile')
        expect(result[2].clicks).toBe(50)
    })

    it('should sort correctly when some impressions are equal', () => {
        const input: TestEntity[] = [
            {
                impressions: 1000,
                clicks: 50,
                device: 'Mobile',
            },
            {
                impressions: 3000,
                clicks: 150,
                device: 'Desktop',
            },
            {
                impressions: 1000,
                clicks: 100,
                device: 'Tablet',
            },
            {
                impressions: 2000,
                clicks: 80,
                device: 'Smart TV',
            },
        ]

        const result = sortByImpressionsAndClicks(input)

        expect(result).toHaveLength(4)
        expect(result[0].device).toBe('Desktop')
        expect(result[0].impressions).toBe(3000)
        expect(result[1].device).toBe('Smart TV')
        expect(result[1].impressions).toBe(2000)
        // When impressions are equal (1000), sort by clicks descending
        expect(result[2].device).toBe('Tablet')
        expect(result[2].impressions).toBe(1000)
        expect(result[2].clicks).toBe(100)
        expect(result[3].device).toBe('Mobile')
        expect(result[3].impressions).toBe(1000)
        expect(result[3].clicks).toBe(50)
    })

    it('should preserve additional properties in entities', () => {
        const input: TestEntity[] = [
            {
                impressions: 1000,
                clicks: 50,
                device: 'Mobile',
            },
            {
                impressions: 2000,
                clicks: 100,
                device: 'Desktop',
            },
        ]

        const result = sortByImpressionsAndClicks(input)

        expect(result).toHaveLength(2)
        expect(result[0]).toMatchObject({
            impressions: 2000,
            clicks: 100,
            device: 'Desktop',
        })
        expect(result[1]).toMatchObject({
            impressions: 1000,
            clicks: 50,
            device: 'Mobile',
        })
    })

    it('should not mutate the original array', () => {
        const input: TestEntity[] = [
            {
                impressions: 1000,
                clicks: 50,
                device: 'Mobile',
            },
            {
                impressions: 2000,
                clicks: 100,
                device: 'Desktop',
            },
        ]

        const originalOrder = input.map((item) => item.device)
        const result = sortByImpressionsAndClicks(input)

        // Original array should remain unchanged
        expect(input.map((item) => item.device)).toEqual(originalOrder)
        // Result should be sorted
        expect(result[0].device).toBe('Desktop')
        expect(result[1].device).toBe('Mobile')
    })

    it('should handle single entity', () => {
        const input: TestEntity[] = [
            {
                impressions: 1000,
                clicks: 50,
                device: 'Mobile',
            },
        ]

        const result = sortByImpressionsAndClicks(input)

        expect(result).toHaveLength(1)
        expect(result[0]).toMatchObject({
            impressions: 1000,
            clicks: 50,
            device: 'Mobile',
        })
    })

    it('should handle entities with zero impressions', () => {
        const input: TestEntity[] = [
            {
                impressions: 0,
                clicks: 0,
                device: 'Mobile',
            },
            {
                impressions: 1000,
                clicks: 50,
                device: 'Desktop',
            },
            {
                impressions: 0,
                clicks: 10,
                device: 'Tablet',
            },
        ]

        const result = sortByImpressionsAndClicks(input)

        expect(result).toHaveLength(3)
        expect(result[0].device).toBe('Desktop')
        expect(result[0].impressions).toBe(1000)
        // When impressions are 0, sort by clicks descending
        expect(result[1].device).toBe('Tablet')
        expect(result[1].impressions).toBe(0)
        expect(result[1].clicks).toBe(10)
        expect(result[2].device).toBe('Mobile')
        expect(result[2].impressions).toBe(0)
        expect(result[2].clicks).toBe(0)
    })

    it('should handle entities with zero clicks when impressions are equal', () => {
        const input: TestEntity[] = [
            {
                impressions: 1000,
                clicks: 0,
                device: 'Mobile',
            },
            {
                impressions: 1000,
                clicks: 100,
                device: 'Desktop',
            },
            {
                impressions: 1000,
                clicks: 50,
                device: 'Tablet',
            },
        ]

        const result = sortByImpressionsAndClicks(input)

        expect(result).toHaveLength(3)
        expect(result[0].device).toBe('Desktop')
        expect(result[0].clicks).toBe(100)
        expect(result[1].device).toBe('Tablet')
        expect(result[1].clicks).toBe(50)
        expect(result[2].device).toBe('Mobile')
        expect(result[2].clicks).toBe(0)
    })

    it('should handle negative values correctly', () => {
        const input: TestEntity[] = [
            {
                impressions: -1000,
                clicks: -50,
                device: 'Mobile',
            },
            {
                impressions: 1000,
                clicks: 50,
                device: 'Desktop',
            },
            {
                impressions: 0,
                clicks: 0,
                device: 'Tablet',
            },
        ]

        const result = sortByImpressionsAndClicks(input)

        expect(result).toHaveLength(3)
        expect(result[0].device).toBe('Desktop')
        expect(result[0].impressions).toBe(1000)
        expect(result[1].device).toBe('Tablet')
        expect(result[1].impressions).toBe(0)
        expect(result[2].device).toBe('Mobile')
        expect(result[2].impressions).toBe(-1000)
    })
})
