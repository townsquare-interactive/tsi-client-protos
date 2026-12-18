import Card from '@/components/Card'
import { type KeywordAnalyticsFooterProps } from '@/components/KeywordAnalytics/KeywordAnalyticsFooter'
import KeywordAnalyticsMainStats, { type KeywordAnalyticsMainStatsData } from '@/components/KeywordAnalytics/KeywordAnalyticsMainStats'
import KeywordAnalyticsExtraStats, { type KeywordAnalyticsExtraStatsData } from '@/components/KeywordAnalytics/KeywordAnalyticsExtraStats'

export type KeywordAnalyticsProps = KeywordAnalyticsFooterProps &
    KeywordAnalyticsExtraStatsData & {
        mainStats: KeywordAnalyticsMainStatsData
    }

export default function KeywordAnalytics(props: KeywordAnalyticsProps) {
    const { mainStats, avgSearchRank, totalMapRank } = props

    return (
        <Card.Container className="!tw-bg-transparent tw-mt-9">
            <div className="tw-flex tw-flex-col xl:tw-flex-row tw-divide-y xl:tw-divide-y-0 xl:tw-divide-x tw-divide-primary-light dark:tw-divide-primary-dark">
                <KeywordAnalyticsMainStats
                    {...mainStats}
                    variant="yellow"
                    className="xl:tw-basis-[526px] md:-tw-translate-y-6 md:-tw-mb-6 tw-rounded-tl-lg tw-rounded-tr-lg xl:tw-rounded-bl-lg"
                />

                <KeywordAnalyticsExtraStats
                    avgSearchRank={avgSearchRank}
                    totalMapRank={totalMapRank}
                    className="bg-gradient xl:tw-rounded-tr-lg tw-rounded-bl-lg tw-rounded-br-lg xl:tw-rounded-bl-none"
                />
            </div>

            {/* <KeywordAnalyticsFooter highestGrowth={highestGrowth} highestRank={highestRank} /> */}
        </Card.Container>
    )
}
