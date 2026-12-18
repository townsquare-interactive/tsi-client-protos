import { describe, it, expect } from 'vitest'
import { groupDeviceEntities } from './groupDeviceEntities'
import type { ClientReportingDevice } from '../hooks/useGetLocalTargetingData/mock'

describe('groupDeviceEntities', () => {
    it('should return an empty array when given an empty array', () => {
        const result = groupDeviceEntities([])
        expect(result).toHaveLength(0)
    })

    it('should return grouped data when there are no duplicates', () => {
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

        const result = groupDeviceEntities(input)

        expect(result).toHaveLength(2)
        expect(result[0]).toMatchObject({
            device: 'Mobile',
            impressions: 1000,
            clicks: 50,
            ctr: 0.05,
        })
        expect(result[1]).toMatchObject({
            device: 'Desktop',
            impressions: 2000,
            clicks: 100,
            ctr: 0.05,
        })
    })

    it('should aggregate impressions and clicks for duplicate device types', () => {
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

        const result = groupDeviceEntities(input)

        expect(result).toHaveLength(1)
        expect(result[0]).toMatchObject({
            device: 'Mobile',
            impressions: 3000,
            clicks: 150,
            ctr: 150 / 3000,
        })
    })

    it('should aggregate multiple duplicate entries correctly', () => {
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
                device: 'Mobile',
                impressions_30d: 3000,
                clicks_30d: 150,
                ctr_30d: 0.05,
                tactic: 'Local',
            },
        ]

        const result = groupDeviceEntities(input)

        expect(result).toHaveLength(1)
        expect(result[0]).toMatchObject({
            device: 'Mobile',
            impressions: 6000,
            clicks: 300,
            ctr: 300 / 6000,
        })
    })

    it('should handle multiple device types correctly', () => {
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
            {
                id: '4',
                device: 'Tablet',
                impressions_30d: 300,
                clicks_30d: 15,
                ctr_30d: 0.05,
                tactic: 'Local',
            },
        ]

        const result = groupDeviceEntities(input)

        expect(result).toHaveLength(3)
        expect(result.find((item) => item.device === 'Mobile')).toMatchObject({
            device: 'Mobile',
            impressions: 3000,
            clicks: 150,
            ctr: 150 / 3000,
        })
        expect(result.find((item) => item.device === 'Desktop')).toMatchObject({
            device: 'Desktop',
            impressions: 500,
            clicks: 25,
            ctr: 25 / 500,
        })
        expect(result.find((item) => item.device === 'Tablet')).toMatchObject({
            device: 'Tablet',
            impressions: 300,
            clicks: 15,
            ctr: 15 / 300,
        })
    })

    it('should handle zero values correctly', () => {
        const input: ClientReportingDevice[] = [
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
                device: 'Mobile',
                impressions_30d: 1000,
                clicks_30d: 50,
                ctr_30d: 0.05,
                tactic: 'Local',
            },
        ]

        const result = groupDeviceEntities(input)

        expect(result).toHaveLength(1)
        expect(result[0]).toMatchObject({
            device: 'Mobile',
            impressions: 1000,
            clicks: 50,
            ctr: 50 / 1000,
        })
    })

    it('should calculate CTR correctly when impressions are zero', () => {
        const input: ClientReportingDevice[] = [
            {
                id: '1',
                device: 'Mobile',
                impressions_30d: 0,
                clicks_30d: 0,
                ctr_30d: 0,
                tactic: 'Local',
            },
        ]

        const result = groupDeviceEntities(input)

        expect(result).toHaveLength(1)
        expect(result[0].ctr).toBe(0)
    })

    it('should handle mixed unique and duplicate entries', () => {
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
                device: 'Mobile',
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

        const result = groupDeviceEntities(input)

        expect(result).toHaveLength(3)

        const mobile = result.find((item) => item.device === 'Mobile')
        expect(mobile).toMatchObject({
            device: 'Mobile',
            impressions: 1500,
            clicks: 75,
            ctr: 75 / 1500,
        })

        const desktop = result.find((item) => item.device === 'Desktop')
        expect(desktop).toMatchObject({
            device: 'Desktop',
            impressions: 2000,
            clicks: 100,
            ctr: 100 / 2000,
        })

        const tablet = result.find((item) => item.device === 'Tablet')
        expect(tablet).toMatchObject({
            device: 'Tablet',
            impressions: 300,
            clicks: 15,
            ctr: 15 / 300,
        })
    })

    it('should handle different tactics correctly (grouping by device only)', () => {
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
                tactic: 'RTG',
            },
        ]

        const result = groupDeviceEntities(input)

        expect(result).toHaveLength(1)
        expect(result[0]).toMatchObject({
            device: 'Mobile',
            impressions: 3000,
            clicks: 150,
            ctr: 150 / 3000,
        })
    })
})

