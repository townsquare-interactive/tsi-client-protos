export type AdPerformance = {
    ctr: number
    adType: string
    clicks: number
    impressions: number
    previous_impressions: number
    change: 'up' | 'down' | 'no-change'
}
