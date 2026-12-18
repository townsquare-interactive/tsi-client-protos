import type { KeywordRanking } from '@/components/KeywordRankings/types'
import type { PageRankApiData, PageRankKeywordRanking } from '@/types/api'
import extractPageRankIndicatorType from '../extractPageRankIndicatorType'
import extractArrayEntities from '@/helpers/extractArrayEntities'

const extractKeywordRankingsEntities = (data: PageRankApiData['keywordRankings']) => {
    const arr = extractArrayEntities<PageRankKeywordRanking>(data)

    const entities = arr.map((entity) => {
        const result: KeywordRanking = {
            keyword: entity.search_term,
            months: entity.months,
            searchVolume: entity.search_volume ?? null,
            currentRank: {
                rank: entity.current_search_rank,
                page: entity.current_page,
            },
            startingSearchRank: {
                rank: entity.starting_search_rank,
                page: entity.starting_page,
            },
            map: entity.map,
            change: {
                type: extractPageRankIndicatorType(entity.starting_search_rank, entity.current_search_rank),
                value: Math.abs(entity.change),
            },
            serpScreenshotUrl: entity.serp_screenshot_url,
        }

        return result
    })

    return entities
}

export default extractKeywordRankingsEntities
