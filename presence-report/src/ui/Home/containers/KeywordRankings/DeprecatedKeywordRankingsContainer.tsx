import { useApiQuery } from '@/hooks/useApiQuery'
import ApiQueryState from '@/components/ApiQueryState'
import Section from '@/components/Section'
import type { DeprecatedApiResponsePageRank, DeprecatedKeywordRanking } from '@/components/DeprecatedKeywordRankings/types'
import DeprecatedKeywordRankings from '@/components/DeprecatedKeywordRankings'
import { useCanRenderKeywordRankings } from '@/hooks/useCanRenderKeywordRankings'

type ApiResponse = {
    pageRank: DeprecatedApiResponsePageRank
}

export default function DeprecatedKeywordRankingsContainer() {
    const result = useApiQuery<ApiResponse>('/reporting/overview/page-rank')
    const data = result.data?.pageRank.keywordRankings ?? []
    const error = result.error
    const canRender = useCanRenderKeywordRankings(data)

    const formattedData: DeprecatedKeywordRanking[] = data.map((entity) => {
        return {
            keyword: entity.keyword,
            currentRank: {
                rank: entity.rank,
                page: entity.page,
            },
            prevRank: {
                rank: entity.previous_rank,
                page: entity.previous_page,
            },
        }
    })

    if (canRender) {
        return (
            <Section.Container title="Keyword Rankings">
                <ApiQueryState error={error}>
                    <DeprecatedKeywordRankings data={formattedData} />
                </ApiQueryState>
            </Section.Container>
        )
    }

    return null
}
