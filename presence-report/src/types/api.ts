import type { Features } from '@/stores/features'

export type NotAvailable = 'N/A'

export type ApiResponseAdLocationByRegion = {
    region_name: string
    city_name: string
    impressions: number
    clicks: number
    lat: number
    lon: number
}

export type ApiResponseDeviceBreakdown = {
    targetingType: {
        geotargeting: ApiDeviceBreakdown
        retargeting: ApiDeviceBreakdown
    }
}

export type ApiDeviceBreakdown = {
    mobile: ApiTargetingByDevice
    desktop: ApiTargetingByDevice
    tablet: ApiTargetingByDevice
    setTopBox: ApiTargetingByDevice
    gameConsoles: ApiTargetingByDevice
    tv: ApiTargetingByDevice
    mediaPlayers: ApiTargetingByDevice
    other: ApiTargetingByDevice
}

type ApiTargetingByDevice = {
    impressions: number
    clicks: number
    ctr: number
    previous_impressions: number
}

export type ApiResponsePerformanceChart = {
    targetingType: {
        geotargeting: ApiResponsePerformanceChartDetails[]
        retargeting: ApiResponsePerformanceChartDetails[]
    }
}

export type ApiResponsePerformanceChartDetails = {
    month: string
    impressions: number
    clicks: number
    ctr: number
}

export type ApiResponseLocalTargetingSummaryData = {
    targetingSummary: {
        impressions: {
            countByPeriod: number
            totalClicks: number
            totalCtr: number
        }
        desktopImpressions: {
            countByPeriod: number
            deskTotalClicks: number
            deskCtr: number
        }
        mobileImpressions: {
            countByPeriod: number
            mobileTotalClicks: number
            mobileCtr: number
        }
        localTargeting: {
            topLocation: string
            ltImpressions: number
            ltClicks: number
        }
    }
}

export type ApiResponseAdPerformance = {
    leaderboard: ApiTargetingByDevice
    tile: ApiTargetingByDevice
    monster: ApiTargetingByDevice
    skyscraper: ApiTargetingByDevice
    mobile: ApiTargetingByDevice
}

export type ApiTargetingData = {
    summary: ApiResponseLocalTargetingSummaryData
    performance: ApiResponsePerformanceChart
    deviceBreakdown: ApiResponseDeviceBreakdown
    adLocations: ApiResponseAdLocationByRegion[]
    adPerformance: ApiResponseAdPerformance
}

export type ApiNumberOrNA = number | NotAvailable

export type ApiResponseTraffic = {
    totalViewsByPeriod: ApiNumberOrNA
    lifetimePageViewsTotal: ApiNumberOrNA
    periodChange: number
    byDevice: {
        desktop: ApiTrafficByDevice
        mobileAndTablet: ApiTrafficByDevice
    }
    bySource: {
        searchPercent: ApiNumberOrNA
        referralPercent: ApiNumberOrNA
        directPercent: ApiNumberOrNA
    }
}

type ApiTrafficByDevice = {
    pageViewsSum: ApiNumberOrNA
    pageViewsPercent: ApiNumberOrNA
}

export type ApiMarketing = {
    countByPeriod: ApiNumberOrNA
    lifetimeTotal: ApiNumberOrNA
    periodChange: number
    emailSms: {
        sentSum: ApiNumberOrNA
        deliveredSum: ApiNumberOrNA
        viewedSum: ApiNumberOrNA
        clickedSum: ApiNumberOrNA
    }
}

export type ApiShortStats = {
    countByPeriod: ApiNumberOrNA | null
    periodChange: number
}

type ApiFullStats = ApiShortStats & {
    lifetimeTotal: ApiNumberOrNA
}

export type ApiResponseBusinessManagment = {
    leads: ApiFullStats
    bookingsCommunication: ApiShortStats
    siteInteractions: {
        formEntriesSum: ApiNumberOrNA
        clicksToCallSum: ApiNumberOrNA
        clicksToDirectionsSum: ApiNumberOrNA
    }
    appointments: {
        upcomingSum: ApiNumberOrNA
        completedSum: ApiNumberOrNA
        conversationsSum: ApiNumberOrNA
    }
}

export type ApiResponseBusinessGeneration = {
    payments: ApiFullStats
    estimatesGenerated: ApiShortStats
    invoicesGenerated: ApiShortStats
}

export type ApiResponseReviews = {
    averageScoreByPeriod: ApiNumberOrNA
    reviewCountByPeriod: ApiNumberOrNA
    averageScoreLifetime: ApiNumberOrNA
    reviewCountLifetime: ApiNumberOrNA
    periodChange: number
}

export type ApiResponseClient = {
    gp_id: string
    business_name: string | null
    finance_service_keys: string
}

export type ApiResponseMeta = {
    classic_dashboard_url: string
    contact_card_url: string | null
    is_agency: boolean
    display_domain: string | null
    feature_flags: Features
    has_key_phrases: boolean
}

export type PageRankValue = number | null

export type ApiData = {
    businessManagement: ApiResponseBusinessManagment
    businessGeneration: ApiResponseBusinessGeneration
    marketing: {
        marketingCampaigns: ApiMarketing
        automatedCampaigns: ApiMarketing
    }
    traffic: ApiResponseTraffic
    reviews: ApiResponseReviews
    client: ApiResponseClient
    meta: ApiResponseMeta
}

export type PageRankHighestDataEntity = {
    title: string
    search_term: string
    initial_position: number
    current_position: number
    change_difference: number
}

export type PageRankSearchKeywordByRank = {
    page: number
    phrase_count: number
    total_search_volume?: number | null
}

export type PageRankKeywordRanking = {
    keyword: string
    search_term: string
    starting_search_rank: number
    current_search_rank: number
    change: number
    map: number | null
    months: number
    starting_page: number
    current_page: number
    search_volume?: number | null
    serp_screenshot_url: string
}

export type PageRankApiData = {
    keywordAnalytics: {
        totalRankings: {
            totalPhrases: number | null
            totalPhrasesRanked: number | null
            totalSearchVolume: number | null
        }
        averageSearchRank: {
            averageSearchRank: number | null
            averageSearchRankPage: number | null
        }
        totalMapRank: number | null
        highestGrowth: PageRankHighestDataEntity | null
        highestRank: PageRankHighestDataEntity | null
    }
    searchKeywordByRank: PageRankSearchKeywordByRank[] | NotAvailable
    keywordRankings: PageRankKeywordRanking[] | NotAvailable
}

type ApiFailurePayload = {
    success: false
    errors: string[]
}

interface ApiResponse<Payload> {
    type: null
    timestamp: number // e.g 1706545459.0894
    ok: true
    hasWarnings: false
    payload: Payload
    meta: string[]
    messages: string[]
}

export type ApiSuccessResponse<Data> = ApiResponse<Data>

export type ApiFailureResponse = ApiResponse<ApiFailurePayload>
