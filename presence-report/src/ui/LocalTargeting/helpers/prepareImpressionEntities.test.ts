import { describe, it, expect } from 'vitest'
import { prepareImpressionEntities } from './prepareImpressionEntities'

type TestEntity = {
    impressions: number
    clicks: number
    device?: string
}

describe('prepareImpressionEntities', () => {
    it('should return an empty array when given an empty array', () => {
        const result = prepareImpressionEntities<TestEntity>([])
        expect(result).toHaveLength(0)
    })

    it('should filter out entities with impressions = 0', () => {
        const input: TestEntity[] = [
            {
                impressions: 1000,
                clicks: 50,
                device: 'Mobile',
            },
            {
                impressions: 0,
                clicks: 0,
                device: 'Desktop',
            },
            {
                impressions: 500,
                clicks: 25,
                device: 'Tablet',
            },
        ]

        const result = prepareImpressionEntities(input)

        expect(result).toHaveLength(2)
        expect(result[0].device).toBe('Mobile')
        expect(result[1].device).toBe('Tablet')
    })

    it('should keep entities with impressions > 0 even if clicks = 0', () => {
        const input: TestEntity[] = [
            {
                impressions: 1000,
                clicks: 0,
                device: 'Mobile',
            },
            {
                impressions: 0,
                clicks: 0,
                device: 'Desktop',
            },
        ]

        const result = prepareImpressionEntities(input)

        expect(result).toHaveLength(1)
        expect(result[0].device).toBe('Mobile')
        expect(result[0].impressions).toBe(1000)
        expect(result[0].clicks).toBe(0)
    })

    it('should return empty array when all entities have impressions = 0', () => {
        const input: TestEntity[] = [
            {
                impressions: 0,
                clicks: 0,
                device: 'Mobile',
            },
            {
                impressions: 0,
                clicks: 0,
                device: 'Desktop',
            },
        ]

        const result = prepareImpressionEntities(input)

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

        const result = prepareImpressionEntities(input)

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

        const result = prepareImpressionEntities(input)

        expect(result).toHaveLength(3)
        expect(result[0].device).toBe('Desktop')
        expect(result[0].clicks).toBe(150)
        expect(result[1].device).toBe('Tablet')
        expect(result[1].clicks).toBe(100)
        expect(result[2].device).toBe('Mobile')
        expect(result[2].clicks).toBe(50)
    })

    it('should filter zero impressions and then sort correctly', () => {
        const input: TestEntity[] = [
            {
                impressions: 1000,
                clicks: 50,
                device: 'Mobile',
            },
            {
                impressions: 0,
                clicks: 0,
                device: 'Desktop',
            },
            {
                impressions: 3000,
                clicks: 150,
                device: 'Tablet',
            },
            {
                impressions: 0,
                clicks: 10,
                device: 'Smart TV',
            },
        ]

        const result = prepareImpressionEntities(input)

        expect(result).toHaveLength(2)
        expect(result[0].device).toBe('Tablet')
        expect(result[0].impressions).toBe(3000)
        expect(result[1].device).toBe('Mobile')
        expect(result[1].impressions).toBe(1000)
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

        const result = prepareImpressionEntities(input)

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

    it('should handle single entity with impressions > 0', () => {
        const input: TestEntity[] = [
            {
                impressions: 1000,
                clicks: 50,
                device: 'Mobile',
            },
        ]

        const result = prepareImpressionEntities(input)

        expect(result).toHaveLength(1)
        expect(result[0]).toMatchObject({
            impressions: 1000,
            clicks: 50,
            device: 'Mobile',
        })
    })

    it('should handle single entity with impressions = 0', () => {
        const input: TestEntity[] = [
            {
                impressions: 0,
                clicks: 0,
                device: 'Mobile',
            },
        ]

        const result = prepareImpressionEntities(input)

        expect(result).toHaveLength(0)
    })
})
