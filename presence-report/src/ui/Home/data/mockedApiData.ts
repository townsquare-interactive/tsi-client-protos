import type { ApiData, PageRankApiData } from '@/types/api'

export const mockedApiData: ApiData = {
    businessManagement: {
        leads: {
            countByPeriod: 0,
            lifetimeTotal: 0,
            periodChange: 1,
        },
        bookingsCommunication: {
            countByPeriod: 0,
            periodChange: 1,
        },
        siteInteractions: {
            formEntriesSum: 0,
            clicksToCallSum: 0,
            clicksToDirectionsSum: 0,
        },
        appointments: {
            upcomingSum: 0,
            completedSum: 0,
            conversationsSum: 0,
        },
    },
    businessGeneration: {
        payments: {
            countByPeriod: 0,
            lifetimeTotal: 0,
            periodChange: 1,
        },
        estimatesGenerated: {
            countByPeriod: 0,
            periodChange: 1,
        },
        invoicesGenerated: {
            countByPeriod: 0,
            periodChange: 1,
        },
    },
    marketing: {
        marketingCampaigns: {
            countByPeriod: 0,
            lifetimeTotal: 0,
            periodChange: 1,
            emailSms: {
                sentSum: 0,
                deliveredSum: 0,
                viewedSum: 0,
                clickedSum: 0,
            },
        },
        automatedCampaigns: {
            countByPeriod: 0,
            lifetimeTotal: 0,
            periodChange: 1,
            emailSms: {
                sentSum: 0,
                deliveredSum: 0,
                viewedSum: 0,
                clickedSum: 0,
            },
        },
    },
    traffic: {
        totalViewsByPeriod: 0,
        lifetimePageViewsTotal: 0,
        periodChange: 1,
        byDevice: {
            desktop: {
                pageViewsSum: 0,
                pageViewsPercent: 0,
            },
            mobileAndTablet: {
                pageViewsSum: 0,
                pageViewsPercent: 0,
            },
        },
        bySource: {
            searchPercent: 0,
            referralPercent: 0,
            directPercent: 0,
        },
    },
    reviews: {
        averageScoreByPeriod: 0,
        reviewCountByPeriod: 0,
        averageScoreLifetime: 0,
        reviewCountLifetime: 0,
        periodChange: 0,
    },
    client: {
        gp_id: '',
        business_name: '',
        finance_service_keys: 'WOYVZSR',
    },
    meta: {
        classic_dashboard_url: '',
        contact_card_url: 'https://google.com',
        is_agency: false,
        display_domain: 'google.com',
        feature_flags: {
            enableBrightLocalComponents: true,
            enableNewBrightLocalRankingAPI: true,
            enableVcitaComponents: true,
            enableGA4Components: true,
            enableUberallComponents: true,
            enableBrightlocalMsvRequest: true,
            enableBrightlocalMsvRequestFE: true,
            enableSERPResultsReporting: true,
            enableLocalTargetingReporting: true,
            enableCrdFeatureFlag: true,
        },
        has_key_phrases: false,
    },
}

export const mockedPageRankApiData: PageRankApiData = {
    keywordAnalytics: {
        totalRankings: {
            totalPhrases: 0,
            totalPhrasesRanked: 0,
            totalSearchVolume: 0,
        },
        averageSearchRank: {
            averageSearchRank: 0,
            averageSearchRankPage: 0,
        },
        totalMapRank: 0,
        highestGrowth: {
            title: '',
            search_term: '',
            initial_position: 0,
            current_position: 0,
            change_difference: 0,
        },
        highestRank: {
            title: '',
            search_term: '',
            initial_position: 0,
            current_position: 0,
            change_difference: 0,
        },
    },
    searchKeywordByRank: [
        {
            page: 0,
            phrase_count: 0,
        },
    ],
    keywordRankings: [],
}
