import type { PageRankValue } from '@/types/api'
import type { IndicatorType } from '../Indicator'

export type KeywordRank = {
    rank: PageRankValue
    page: PageRankValue
}

export type KeywordRanking = {
    keyword: string
    months: number
    searchVolume: number | null
    currentRank: KeywordRank
    startingSearchRank: KeywordRank
    map: number | null
    change: {
        type: IndicatorType
        value: number
    }
    serpScreenshotUrl: string
}

export type SerpScreenshotUrls = {
    keyword: string
    serpScreenshotUrl: string
}

export type KeywordRankingMeta = {
    serpScreenshotUrls: SerpScreenshotUrls[]
}
