import BusinessGenerationDetails, { type BusinessGenerationDetailsData } from '@/components/BusinessGenerationDetails'
import clsx from 'clsx'

export type KeywordAnalyticsExtraStatsData = {
    avgSearchRank: BusinessGenerationDetailsData
    totalMapRank: BusinessGenerationDetailsData
}

export type KeywordAnalyticsExtraStatsProps = KeywordAnalyticsExtraStatsData & {
    className?: string
}

export default function KeywordAnalyticsExtraStats(props: KeywordAnalyticsExtraStatsProps) {
    const { avgSearchRank, totalMapRank, className } = props

    return (
        <div
            className={clsx(
                'tw-flex-1 tw-grid tw-grid-cols-1 lg:tw-grid-cols-2 tw-divide-y lg:tw-divide-y-0 lg:tw-divide-x tw-divide-primary-light dark:tw-divide-primary-dark',
                className
            )}
        >
            <BusinessGenerationDetails label="Average Search Rank" data={avgSearchRank} />
            <BusinessGenerationDetails label="Average Map Rank" data={totalMapRank} />
        </div>
    )
}
