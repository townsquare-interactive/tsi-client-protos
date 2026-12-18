import Section from '@/components/Section'

// Data
import tooltips from '@/data/tooltips'

// Data containers
import BusinessManagementContainer from '@/ui/Home/containers/BusinessManagement'
import MarketingContainer from '@/ui/Home/containers/Marketing'
import SiteViewsContainer from '@/ui/Home/containers/SiteViews'
import BusinessGenerationContainer from '@/ui/Home/containers/BusinessGeneration'
import FeedbackAndReviewsContainer from '@/ui/Home/containers/FeedbackAndReviews'
import KeywordAnalyticsContainer from './containers/KeywordAnalytics'

import { type ComponentProps } from 'react'
import { useFeatures } from '@/stores/features'
import { useServiceKeys } from '@/stores/serviceKeys'
import KeywordRankings from './containers/KeywordRankings'
import { useGlobalConfig } from '@/stores/globalConfig'

type ContentProps = ComponentProps<'div'>

export default function Content(props: ContentProps) {
    const features = useFeatures()
    const serviceKeys = useServiceKeys()
    const globalConfig = useGlobalConfig()

    return (
        <div {...props}>
            {features.enableVcitaComponents && (
                <Section.Container title="Business Management" tooltip={tooltips.businessManagement}>
                    <BusinessManagementContainer />
                </Section.Container>
            )}

            {features.enableVcitaComponents && serviceKeys.includes('V') && (
                <Section.Container title="Business Generation" tooltip={tooltips.businessGeneration}>
                    <BusinessGenerationContainer />
                </Section.Container>
            )}

            {features.enableVcitaComponents && serviceKeys.includes('V') && (
                <Section.Container title="Marketing" tooltip={tooltips.marketing}>
                    <MarketingContainer />
                </Section.Container>
            )}

            {features.enableNewBrightLocalRankingAPI && globalConfig.hasKeyPhrases && (
                <Section.Container title="Keyword Analytics" tooltip={tooltips.keywordAnalytics}>
                    <KeywordAnalyticsContainer />
                </Section.Container>
            )}

            <KeywordRankings />

            {features.enableGA4Components && (
                <Section.Container title="Site Views" tooltip={tooltips.siteViews}>
                    <SiteViewsContainer />
                </Section.Container>
            )}

            {features.enableUberallComponents && (
                <Section.Container title="Feedback & Reviews" tooltip={tooltips.feedbackAndReviews}>
                    <FeedbackAndReviewsContainer />
                </Section.Container>
            )}
        </div>
    )
}
