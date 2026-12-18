import type { Features } from '@/stores/features'
import type { GlobalConfig } from '@/stores/globalConfig'

export const checkShouldRenderPageRank = (features: Features | null, config: GlobalConfig) => {
    return !!(features?.enableNewBrightLocalRankingAPI && config.hasKeyPhrases)
}
