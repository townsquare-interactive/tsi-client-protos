import type { PageRankValue } from '@/types/api'

export type DeprecatedKeywordRank = {
    rank: PageRankValue
    page: PageRankValue
}

export type DeprecatedKeywordRanking = {
    keyword: string
    currentRank: DeprecatedKeywordRank
    prevRank: DeprecatedKeywordRank
}

type DeprecatedPageRankKeywordRankingEntity = {
    keyword: string
    rank: PageRankValue
    page: PageRankValue
    previous_rank: PageRankValue
    previous_page: PageRankValue
    screenshot: string
}

export type DeprecatedApiResponsePageRank = {
    keywordAnalytics: string
    keywordRankings: DeprecatedPageRankKeywordRankingEntity[]
}
