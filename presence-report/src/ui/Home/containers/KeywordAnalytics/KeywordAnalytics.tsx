import ApiQueryState from '@/components/ApiQueryState'
import { useApiQuery } from '@/hooks/useApiQuery'
import type { PageRankApiData } from '@/types/api'
import KeywordAnalyticsCard from '@/ui/Home/components/KeywordAnalyticsCard'
import { mockedPageRankApiData } from '../../data/mockedApiData'
import getPercentageByTotalValue from '@/helpers/getPercentageByTotalValue'
import prepareHighestValue from '@/helpers/prepareHighestValue/prepareHighestValue'

type ApiResponse = {
    pageRank: PageRankApiData
}

export default function KeywordAnalyticsContainer() {
    const result = useApiQuery<ApiResponse | undefined>('/reporting/overview/page-rank')
    const data = result.data?.pageRank.keywordAnalytics ?? mockedPageRankApiData.keywordAnalytics

    return (
        <ApiQueryState error={result.error}>
            <KeywordAnalyticsCard
                mainStats={{
                    value: {
                        current: data.totalRankings.totalPhrasesRanked,
                        total: data.totalRankings.totalPhrases,
                    },
                    phrasesPercentage: getPercentageByTotalValue(data.totalRankings.totalPhrasesRanked, data.totalRankings.totalPhrases),
                    searchVol: data.totalRankings.totalSearchVolume,
                }}
                avgSearchRank={{
                    countByPeriod: data.averageSearchRank.averageSearchRank,
                    // details: [`Page ${data.averageSearchRank.averageSearchRankPage}`], Temporarily hiding - TI-6766
                    periodChange: 1,
                }}
                totalMapRank={{
                    countByPeriod: data.totalMapRank,
                    periodChange: 1,
                }}
                highestGrowth={prepareHighestValue(data.highestGrowth)}
                highestRank={prepareHighestValue(data.highestRank)}
            />
        </ApiQueryState>
    )
}
