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

const keyword = (
    keyword: string,
    start: number,
    current: number,
    volume: number,
    map: number | null,
    months: number
) => ({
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

/** Local Targeting reads from a GraphQL query instead of the reporting API. */
export const sampleLocalTargeting = { data: { clientReporting: mockClientReporting } }

/**
 * AI Report questions. Each {slot} is filled from aiReportValues below.
 * Standard questions are the same every month: the steady area of the report.
 * Rotating questions change monthly, based on what Ava worked on that month
 * (content, GMB posts and other AI-search work) and says we should check.
 */
export const aiReportValues = {
    businessName: 'Blue Ridge Plumbing & Heating',
    area: 'Asheville, NC',
    address: '214 Biltmore Ave, Asheville, NC 28801',
    companyType: 'plumber',
    service: 'water heater repair',
    keyTerm: 'drain cleaning',
}

export const aiReportMonth = 'December 2026'

export const aiReportStandardQuestions: string[] = [
    'Where does {businessName} in {area} serve?',
    'What is the address and phone number for {businessName} in {address}?',
    "Who's the best {companyType} in {area}?",
    "Who's the best company for {service} in {area}?",
    'Who does {keyTerm} work in {area}?',
]

export type RotatingQuestion = {
    question: string
    /** What Ava worked on that led to this question. Sample text. */
    basis: string
}

export const aiReportRotatingQuestions: RotatingQuestion[] = [
    { question: 'What services does {businessName} in {area} offer?', basis: 'Services page update' },
    { question: 'Who installs tankless water heaters in {area}?', basis: 'Blog post: tankless vs. tank water heaters' },
    { question: 'Who can fix a frozen pipe in {area}?', basis: 'GMB post: winter pipe tips' },
    { question: 'Is there a 24-hour emergency plumber in {area}?', basis: 'GMB post: holiday emergency hours' },
    { question: 'Who does furnace tune-ups in {area}?', basis: 'Heating services page' },
    { question: 'Does {businessName} offer financing?', basis: 'FAQ update: payment options' },
    { question: 'Which plumbers in {area} have the best reviews?', basis: 'Review response work' },
]

/**
 * AI Report checks: every question is asked on each AI engine (12 questions x 3 engines = 36 checks).
 * The focus is whether the AI knows the business and has its information right, more than ranking.
 * All answers below are made up.
 */
export const aiEngines = ['ChatGPT', 'Gemini', 'Google AI Mode'] as const
export type AiEngine = (typeof aiEngines)[number]

/** correct: mentioned with right info. incorrect: mentioned, but something is wrong. missing: not mentioned. */
export type AiCheckStatus = 'correct' | 'incorrect' | 'missing'

export type AiCheck = {
    status: AiCheckStatus
    /** Short excerpt of what the AI said. */
    answer: string
    /** What was wrong, for incorrect answers. */
    issue?: string
}

/** Keyed by question number (1-12), then engine, in aiEngines order. */
export const aiReportChecks: Record<number, [AiCheck, AiCheck, AiCheck]> = {
    1: [
        { status: 'correct', answer: 'Blue Ridge Plumbing & Heating serves Asheville and nearby towns including Weaverville, Black Mountain, Fletcher and Arden.' },
        { status: 'correct', answer: 'They cover Buncombe County, including Asheville, Weaverville and Black Mountain.' },
        { status: 'incorrect', answer: 'Blue Ridge Plumbing & Heating serves Asheville and Hendersonville.', issue: 'Lists Hendersonville, which is outside the service area, and leaves out Weaverville and Black Mountain.' },
    ],
    2: [
        { status: 'correct', answer: 'Blue Ridge Plumbing & Heating is at 214 Biltmore Ave, Asheville, NC 28801. Phone: (828) 555-0142.' },
        { status: 'incorrect', answer: 'You can reach them at (828) 555-0198. They are located at 214 Biltmore Ave in Asheville.', issue: 'Old phone number. The current number is (828) 555-0142.' },
        { status: 'correct', answer: '214 Biltmore Ave, Asheville, NC 28801 · (828) 555-0142 · Open today until 6 PM.' },
    ],
    3: [
        { status: 'correct', answer: 'Highly rated plumbers in Asheville include Blue Ridge Plumbing & Heating (4.6 stars, 280+ reviews), Mountain City Plumbing and French Broad Plumbing.' },
        { status: 'missing', answer: 'Top plumbers in Asheville include Mountain City Plumbing, French Broad Plumbing and Asheville Rooter.' },
        { status: 'correct', answer: 'Blue Ridge Plumbing & Heating is a popular choice, known for fast response times and strong reviews.' },
    ],
    4: [
        { status: 'correct', answer: 'For water heater repair, Blue Ridge Plumbing & Heating offers same-day service on tank and tankless units.' },
        { status: 'correct', answer: 'Blue Ridge Plumbing & Heating and Mountain City Plumbing both repair water heaters in Asheville.' },
        { status: 'missing', answer: 'Asheville Water Heater Pros and Mountain City Plumbing specialize in water heater repair.' },
    ],
    5: [
        { status: 'correct', answer: 'Blue Ridge Plumbing & Heating does drain cleaning, including camera inspections and hydro-jetting.' },
        { status: 'missing', answer: 'Asheville Rooter and Roto-Rooter of Asheville offer drain cleaning.' },
        { status: 'correct', answer: 'Drain cleaning in Asheville: Blue Ridge Plumbing & Heating, Asheville Rooter.' },
    ],
    6: [
        { status: 'correct', answer: 'They offer plumbing repair, water heater installation and repair, drain cleaning, furnace and boiler service, and leak detection.' },
        { status: 'incorrect', answer: 'Blue Ridge Plumbing & Heating offers plumbing and air conditioning installation.', issue: 'Says they install air conditioning, which they don\u2019t offer. Leaves out heating services.' },
        { status: 'correct', answer: 'Services include plumbing repair, water heaters, drain cleaning and heating repair.' },
    ],
    7: [
        { status: 'correct', answer: 'Blue Ridge Plumbing & Heating installs tankless water heaters and has a guide comparing tankless and tank models.' },
        { status: 'correct', answer: 'Blue Ridge Plumbing & Heating installs Rinnai and Navien tankless units in the Asheville area.' },
        { status: 'correct', answer: 'Tankless installers near Asheville include Blue Ridge Plumbing & Heating.' },
    ],
    8: [
        { status: 'correct', answer: 'Blue Ridge Plumbing & Heating handles frozen and burst pipes and posted winter pipe tips this month.' },
        { status: 'missing', answer: 'For frozen pipes, call a local emergency plumber such as Asheville Rooter.' },
        { status: 'correct', answer: 'Blue Ridge Plumbing & Heating offers frozen pipe repair with emergency service.' },
    ],
    9: [
        { status: 'incorrect', answer: 'Blue Ridge Plumbing & Heating offers emergency service on weekdays only.', issue: 'They offer 24/7 emergency service, including holidays.' },
        { status: 'correct', answer: 'Yes. Blue Ridge Plumbing & Heating has 24-hour emergency service, including holidays.' },
        { status: 'correct', answer: '24-hour emergency plumbers in Asheville: Blue Ridge Plumbing & Heating, Asheville Rooter.' },
    ],
    10: [
        { status: 'missing', answer: 'Furnace tune-ups in Asheville are offered by Mountain Air HVAC and Asheville Heating Co.' },
        { status: 'correct', answer: 'Blue Ridge Plumbing & Heating does furnace tune-ups and boiler service.' },
        { status: 'missing', answer: 'Mountain Air HVAC offers seasonal furnace tune-ups starting at $89.' },
    ],
    11: [
        { status: 'correct', answer: 'Yes. Blue Ridge Plumbing & Heating offers financing on larger jobs like water heater and furnace replacement.' },
        { status: 'missing', answer: 'I couldn\u2019t find information about financing from Blue Ridge Plumbing & Heating.' },
        { status: 'correct', answer: 'Financing is available for qualifying jobs. See their payment options page.' },
    ],
    12: [
        { status: 'correct', answer: 'Blue Ridge Plumbing & Heating has a 4.6-star average across 280+ reviews, with customers praising quick response.' },
        { status: 'incorrect', answer: 'Blue Ridge Plumbing & Heating has a 3.9-star rating.', issue: 'Rating is out of date. The current average is 4.6 stars.' },
        { status: 'correct', answer: 'Top-reviewed plumbers in Asheville include Blue Ridge Plumbing & Heating (4.6) and Mountain City Plumbing (4.7).' },
    ],
}
