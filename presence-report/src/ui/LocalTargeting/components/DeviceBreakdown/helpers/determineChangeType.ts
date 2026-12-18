import type { IndicatorType } from '@/components/Indicator/Indicator'

interface ImpressionsData {
    impressions: number
    previous_impressions?: number | null
}

export function determineChangeType(props: ImpressionsData): IndicatorType {
    const { impressions, previous_impressions } = props

    if (previous_impressions === null || previous_impressions === undefined || impressions === previous_impressions) {
        return 'no-change'
    }

    return impressions > previous_impressions ? 'up' : 'down'
}
