import type { IndicatorType } from '@/components/Indicator'

export type DeviceTypes = {
    color: {
        dark: string
        light: string
    }
    deviceType: string
    impressions: number
    clicks: number
    ctr: number
    previous_impressions: number | null
    change: IndicatorType
}
