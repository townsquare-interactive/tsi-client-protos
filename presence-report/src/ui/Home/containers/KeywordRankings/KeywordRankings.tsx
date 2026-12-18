import { useFeatures } from '@/stores/features'
import DeprecatedKeywordRankingsContainer from './DeprecatedKeywordRankingsContainer'

export default function KeywordRankings() {
    const features = useFeatures()

    // We need to hide this section if feature flag is active.
    // See this thread: https://tsmproducts.slack.com/archives/C067SJSDPJR/p1723821399028549?thread_ts=1723820475.865429&cid=C067SJSDPJR
    if (features.enableNewBrightLocalRankingAPI) {
        return null
    }

    if (features.enableBrightLocalComponents) {
        return <DeprecatedKeywordRankingsContainer />
    }

    return null
}
