import Card from '@/components/Card'
// import KeywordAnalyticsFooter from '@/components/KeywordAnalytics/KeywordAnalyticsFooter'
import type { KeywordAnalyticsFooterProps } from '@/components/KeywordAnalytics/KeywordAnalyticsFooter/KeywordAnalyticsFooter'
import clsx from 'clsx'
import KeywordAnalyticsMainStats, { type KeywordAnalyticsMainStatsData } from '@/components/KeywordAnalytics/KeywordAnalyticsMainStats'
import KeywordAnalyticsExtraStats, { type KeywordAnalyticsExtraStatsData } from '@/components/KeywordAnalytics/KeywordAnalyticsExtraStats'

type KeywordAnalyticsCardProps = KeywordAnalyticsFooterProps &
    KeywordAnalyticsExtraStatsData & {
        mainStats: KeywordAnalyticsMainStatsData
    }

export default function KeywordAnalyticsCard(props: KeywordAnalyticsCardProps) {
    const { mainStats, avgSearchRank, totalMapRank } = props

    return (
        <Card.Container className="!tw-overflow-hidden">
            <div
                className={clsx(
                    'tw-grid tw-grid-cols-1 xl:tw-grid-cols-2 tw-divide-y xl:tw-divide-y-0 xl:tw-divide-x tw-divide-primary-light dark:tw-divide-primary-dark'
                )}
            >
                <KeywordAnalyticsMainStats {...mainStats} variant="cyan" />
                <KeywordAnalyticsExtraStats avgSearchRank={avgSearchRank} totalMapRank={totalMapRank} className="tw-bg-slate-50 dark:tw-bg-slate-950" />
            </div>

            {/* <KeywordAnalyticsFooter highestGrowth={highestGrowth} highestRank={highestRank} /> */}
        </Card.Container>
    )
}
