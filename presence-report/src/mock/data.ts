/**
 * PROTOTYPE SAMPLE DATA
 *
 * Every number the report shows comes from this file. Nothing calls staging
 * or production. The business below is made up. Edit any value here and the
 * page updates on reload.
 */
import type { ApiData, PageRankApiData } from '@/types/api'
import { mockClientReporting } from '@/ui/LocalTargeting/hooks/useGetLocalTargetingData/mock'

export const sampleOverview: ApiData = {
    businessManagement: {
        leads: { countByPeriod: 48, lifetimeTotal: 1236, periodChange: 12 },
        bookingsCommunication: { countByPeriod: 31, periodChange: 8 },
        siteInteractions: {
            formEntriesSum: 22,
            clicksToCallSum: 64,
            clicksToDirectionsSum: 17,
        },
        appointments: { upcomingSum: 9, completedSum: 26, conversationsSum: 41 },
    },
    businessGeneration: {
        payments: { countByPeriod: 18420, lifetimeTotal: 412650, periodChange: 5 },
        estimatesGenerated: { countByPeriod: 14, periodChange: -3 },
        invoicesGenerated: { countByPeriod: 21, periodChange: 10 },
    },
    marketing: {
        marketingCampaigns: {
            countByPeriod: 3,
            lifetimeTotal: 57,
            periodChange: 50,
            emailSms: { sentSum: 2840, deliveredSum: 2762, viewedSum: 1105, clickedSum: 188 },
        },
        automatedCampaigns: {
            countByPeriod: 6,
            lifetimeTotal: 140,
            periodChange: 0,
            emailSms: { sentSum: 912, deliveredSum: 897, viewedSum: 430, clickedSum: 71 },
        },
    },
    traffic: {
        totalViewsByPeriod: 3417,
        lifetimePageViewsTotal: 98250,
        periodChange: 14,
        byDevice: {
            desktop: { pageViewsSum: 1196, pageViewsPercent: 0.35 },
            mobileAndTablet: { pageViewsSum: 2221, pageViewsPercent: 0.65 },
        },
        bySource: { searchPercent: 0.58, referralPercent: 0.17, directPercent: 0.25 },
    },
    reviews: {
        averageScoreByPeriod: 4.8,
        reviewCountByPeriod: 11,
        averageScoreLifetime: 4.6,
        reviewCountLifetime: 284,
        periodChange: 22,
    },
    client: {
        gp_id: 'DEMO0001',
        business_name: 'Blue Ridge Plumbing & Heating',
        finance_service_keys: 'WOYVZSRT',
    },
    meta: {
        classic_dashboard_url: '',
        contact_card_url: '#contact',
        is_agency: false,
        display_domain: 'blueridgeplumbing.example',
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
        has_key_phrases: true,
    },
}

const keyword = (keyword: string, start: number, current: number, volume: number, map: number | null, months: number) => ({
    keyword,
    search_term: keyword,
    starting_search_rank: start,
    current_search_rank: current,
    change: start - current,
    map,
    months,
    starting_page: Math.ceil(start / 10),
    current_page: Math.ceil(current / 10),
    search_volume: volume,
    serp_screenshot_url: '',
})

const keywordRankings = [
    keyword('plumber asheville nc', 14, 3, 1900, 2, 9),
    keyword('emergency plumber asheville', 22, 5, 880, 3, 9),
    keyword('water heater repair asheville', 31, 8, 590, 4, 7),
    keyword('furnace repair asheville', 18, 6, 720, null, 9),
    keyword('drain cleaning asheville', 9, 2, 480, 1, 9),
    keyword('tankless water heater installation', 45, 19, 320, null, 5),
    keyword('heating contractor near me', 27, 12, 1300, 5, 6),
    keyword('sewer line repair asheville', 38, 24, 210, null, 4),
    keyword('boiler repair asheville', 16, 11, 170, 6, 9),
    keyword('leak detection asheville', 52, 33, 140, null, 3),
]

export const samplePageRank: PageRankApiData = {
    keywordAnalytics: {
        totalRankings: { totalPhrases: 25, totalPhrasesRanked: 21, totalSearchVolume: 9840 },
        averageSearchRank: { averageSearchRank: 12, averageSearchRankPage: 2 },
        totalMapRank: 7,
        highestGrowth: {
            title: 'Water heater repair',
            search_term: 'water heater repair asheville',
            initial_position: 31,
            current_position: 8,
            change_difference: 23,
        },
        highestRank: {
            title: 'Drain cleaning',
            search_term: 'drain cleaning asheville',
            initial_position: 9,
            current_position: 2,
            change_difference: 7,
        },
    },
    searchKeywordByRank: [
        { page: 1, phrase_count: 11, total_search_volume: 6290 },
        { page: 2, phrase_count: 6, total_search_volume: 2110 },
        { page: 3, phrase_count: 3, total_search_volume: 1020 },
        { page: 4, phrase_count: 1, total_search_volume: 420 },
    ],
    keywordRankings,
}

/** Payload returned for each reporting endpoint the app calls. */
const payloadByEndpoint: Record<string, unknown> = {
    '/reporting/overview/meta': { client: sampleOverview.client, meta: sampleOverview.meta },
    '/reporting/overview/site-views': { traffic: sampleOverview.traffic },
    '/reporting/overview/business-generation': { businessGeneration: sampleOverview.businessGeneration },
    '/reporting/overview/business-management': { businessManagement: sampleOverview.businessManagement },
    '/reporting/overview/marketing': { marketing: sampleOverview.marketing },
    '/reporting/overview/reviews': { reviews: sampleOverview.reviews },
    '/reporting/overview/page-rank': { pageRank: samplePageRank },
}

export const getSamplePayload = (endpoint: string) => {
    const payload = payloadByEndpoint[endpoint]

    if (payload === undefined) {
        throw new Error(`No sample data for "${endpoint}". Add it to src/mock/data.ts`)
    }

    return structuredClone(payload)
}

/**
 * Where the ads showed: [town, impressions, clicks]. They add up to the Local Targeting summary totals.
 * The page only shows the last 30 days, so the date is always a few days ago; a fixed one would make the section disappear.
 */
const adLocations: [string, number, number][] = [
    ['Asheville', 48200, 2010],
    ['Weaverville', 22600, 890],
    ['Black Mountain', 19400, 742],
    ['Arden', 17300, 668],
    ['Fletcher', 15100, 561],
    ['Swannanoa', 12900, 477],
    ['Candler', 10400, 389],
    ['Woodfin', 8266, 309],
    ['Leicester', 6300, 224],
    ['Fairview', 5000, 170],
]

const recentDay = new Date(Date.now() - 3 * 86_400_000).toISOString()

const geo = adLocations.map(([city, impressions, geo_clicks]) => ({ id: city, city, state: 'NC', impressions, geo_clicks, day: recentDay, tactic: 'Local' }))

/** Local Targeting reads from a GraphQL query instead of the reporting API. */
export const sampleLocalTargeting = { data: { clientReporting: { ...mockClientReporting, geo } } }
