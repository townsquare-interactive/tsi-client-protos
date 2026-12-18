import Section from '@/components/Section'
import KeywordAnalytics from './components/KeywordAnalytics'
import SearchKeywordByRank from './components/SearchKeywordByRank'
import KeywordRankings from '@/components/KeywordRankings'
import { useApiQuery } from '@/hooks/useApiQuery'
import type { PageRankApiData } from '@/types/api'
import getPercentageByTotalValue from '@/helpers/getPercentageByTotalValue'
import extractSearchKeywordByRankEntities from './helpers/extractSearchKeywordByRankEntities'
import extractKeywordRankingsEntities from '@/helpers/extractKeywordRankingsEntities'
import { useCanRenderKeywordRankings } from '@/hooks/useCanRenderKeywordRankings'
import tooltips from '@/data/tooltips'
import prepareHighestValue from '@/helpers/prepareHighestValue/prepareHighestValue'

type Response = {
    pageRank: PageRankApiData
}

export default function Content() {
    const response = useApiQuery<Response | undefined>('/reporting/overview/page-rank')

    const data = response.data?.pageRank ?? null
    const canRenderKeywordRankings = useCanRenderKeywordRankings(data?.keywordRankings)

    if (!data) {
        return null
    }

    const searchKeywordByRankSegments = extractSearchKeywordByRankEntities(data.searchKeywordByRank)
    const keywordRankingsEntities = extractKeywordRankingsEntities(data.keywordRankings)

    return (
        <div className="tw-space-y-16">
            <Section.Container title="Keyword Analytics" tooltip={tooltips.keywordAnalytics}>
                <KeywordAnalytics
                    mainStats={{
                        value: {
                            current: data.keywordAnalytics.totalRankings.totalPhrasesRanked,
                            total: data.keywordAnalytics.totalRankings.totalPhrases,
                        },
                        phrasesPercentage: getPercentageByTotalValue(
                            data.keywordAnalytics.totalRankings.totalPhrasesRanked,
                            data.keywordAnalytics.totalRankings.totalPhrases
                        ),
                        searchVol: data.keywordAnalytics.totalRankings.totalSearchVolume,
                    }}
                    avgSearchRank={{
                        countByPeriod: data.keywordAnalytics.averageSearchRank.averageSearchRank,
                        // details: [`Page ${data.keywordAnalytics.averageSearchRank.averageSearchRankPage}`], Temporarily hiding - TI-6766
                        periodChange: 1,
                    }}
                    totalMapRank={{
                        countByPeriod: data.keywordAnalytics.totalMapRank,
                        periodChange: 1,
                    }}
                    highestGrowth={prepareHighestValue(data.keywordAnalytics.highestGrowth)}
                    highestRank={prepareHighestValue(data.keywordAnalytics.highestRank)}
                />
            </Section.Container>

            {canRenderKeywordRankings && (
                <Section.Container title="Keyword Rankings" tooltip={tooltips.keywordRankings}>
                    <KeywordRankings data={keywordRankingsEntities} />
                </Section.Container>
            )}

            {searchKeywordByRankSegments.length > 0 && (
                <Section.Container title="Search Keyword by Rank" tooltip={tooltips.searchKeywordByRank}>
                    <SearchKeywordByRank segments={searchKeywordByRankSegments} />
                </Section.Container>
            )}
        </div>
    )
}
