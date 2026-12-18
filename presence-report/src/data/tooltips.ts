import type { TooltipEntity } from '@/components/Section/types'

type Key =
    | 'businessManagement'
    | 'businessGeneration'
    | 'marketing'
    | 'keywordAnalytics'
    | 'siteViews'
    | 'feedbackAndReviews'
    | 'localTargetingSummary'
    | 'geotargetingPerformance'
    | 'retargetingPerformance'
    | 'geotargetingDeviceBreakdown'
    | 'retargetingDeviceBreakdown'
    | 'searchKeywordByRank'
    | 'keywordRankings'
    | 'adLocations'

const tooltips: Record<Key, TooltipEntity> = {
    businessManagement: {
        title: 'Business Management',
        content: [
            {
                title: 'Lead Count',
                text: 'This number shows how many leads (interested potential clients) your business received during a given time period. These come from forms that were filled out, clicks to call or clicks to direction.',
            },
            {
                title: 'Bookings & Communication',
                text: 'Keep track of how many appointments your business has received so far. This includes upcoming appointments, completed appointments and conversations you’ve started with potential clients.',
            },
        ],
    },
    businessGeneration: {
        title: 'Business Generation',
        content: [
            {
                title: 'Payments',
                text: 'This figure shows the total dollar amount of payments your business has taken in so far, so you can easily see your revenue and keep an eye on payments you may still be expecting.',
            },
            {
                title: 'Estimates Generated',
                text: 'You can use this number to compare how many cost estimates you’ve sent to interested clients.',
            },
            {
                title: 'Invoices Generated',
                text: 'Easily keep track of how many payment invoices you have sent out after providing your services to clients. This allows you to assess how much business you’ve done and keep tabs on payments that are still incoming.',
            },
        ],
    },
    marketing: {
        title: 'Marketing',
        content: [
            {
                title: 'Marketing Campaigns',
                text: 'Take a look at what types of marketing campaigns you have sent out by email and/or text. You’ll be able to see how many of these have been delivered, clicked on and viewed. That way, you can evaluate how well your campaign is being received by your client base.',
            },
            {
                title: 'Automated Campaigns',
                text: 'These numbers allow you to track how well your recurring campaigns perform. For instance, this tracks any emails and texts you schedule to be sent out weekly, monthly, etc.',
            },
        ],
    },
    keywordAnalytics: {
        title: 'Keyword Analytics',
        content: [
            {
                title: 'Total Rankings',
                text: 'View your total number of rankings, the percentage of keyword phrases that are ranking and the total audience you have reached. This helps you accurately assess your campaign’s reach and understand your highest ranking and highest growth area.',
            },
            {
                title: 'Average Search Rank',
                text: 'This data point shows you what page on average your business appears on in a keyword search. You’ll also see what position on that page you’re in to give you a better idea of how visible your business is.',
            },
            {
                title: 'Average Map Rank',
                text: 'Keep track of how your campaign keyterms are ranking in a specific area, so you can spot opportunities to boost your rankings.',
            },
        ],
    },
    siteViews: {
        title: 'Site Views',
        content: [
            {
                title: 'Total Views',
                text: 'Check how many times your website has been visited. This helps you understand how much traffic your site is getting from certain sources, so you can learn where your campaign is successful and where it could have room to grow.',
            },
            {
                title: 'Desktop Views',
                text: 'See how many people are viewing your site on a traditional desktop or laptop computer.',
            },
            {
                title: 'Mobile Views',
                text: 'See how many people are viewing your site from their phone, tablet or other device.',
            },
            {
                title: 'Referral vs Direct Traffic',
                text: 'Learn how many visitors are finding your business from an internet search versus direct website access. This can help you learn which ways of attracting business have been most successful for you.',
            },
        ],
    },
    feedbackAndReviews: {
        title: 'Feedback & Reviews',
        content: [
            {
                text: 'Keep track of how many reviews have been submitted for your business over a certain period of time. You can also see what the average review score is for your business, so you understand how your company is being perceived by past and potential clients.',
            },
        ],
    },
    localTargetingSummary: {
        title: 'Summary',
        content: [
            {
                title: 'Total Impressions',
                text: 'This data will give you the big picture on your marketing campaign in terms of how many people have viewed your site, what your top ranking area is and what the click-through rate (CTR) of your site is. CTR is the number of clicks you’ve gotten divided by how many times your site was shown, allowing you to measure engagement with your ads.',
            },
            {
                title: 'Desktop',
                text: 'View the CTR for potential customers that engage with your site from computers or laptops.',
            },
            {
                title: 'Mobile',
                text: 'View the CTR for potential customers that engage with your site via their phone, tablet or other device.',
            },
        ],
    },
    geotargetingPerformance: {
        title: 'Geotargeting Performance',
        content: [
            {
                text: 'Track your current ad campaign’s impressions, clicks and CTR month by month.',
            },
        ],
    },
    retargetingPerformance: {
        title: 'Retargeting Performance',
        content: [
            {
                text: 'Keep track of the month-by-month changes in your retargeting data, so you can assess the overall success of your ongoing ad campaign.',
            },
        ],
    },
    geotargetingDeviceBreakdown: {
        title: 'Geotargeting Device Breakdown',
        content: [
            {
                text: 'See what types of devices are interacting with your ad campaign in terms of mobile phones, desktops and laptops, tablets and more.',
            },
        ],
    },
    retargetingDeviceBreakdown: {
        title: 'Retargeting Device Breakdown',
        content: [
            {
                text: 'This data shows you how many impressions and clicks come from each type of device. Potential customers may view your campaign from mobile phones, desktop computers, laptops, tablets and more. Use this data to understand how information most often reaches your client base.',
            },
        ],
    },
    searchKeywordByRank: {
        title: 'Search Keyword by Rank',
        content: [
            {
                text: 'This data shows how many of your keyword phrases are ranking on different search pages. You’ll also be able to see where on each page those phrases are ranking. This allows you to see which phrases are performing the best and which need a rankings boost.',
            },
        ],
    },
    keywordRankings: {
        title: 'Keyword Rankings',
        content: [
            {
                text: 'This section allows you to view how each of your optimized keyterms is ranking, where they started and how their position has changed since your campaign began. That way, you can track how your keyterms are performing over time.',
            },
        ],
    },
    adLocations: {
        title: 'Top 10 Locations for Ads',
        content: [
            {
                text: 'This section breaks down the top 10 cities and regions where your ad campaign is being viewed.',
            },
        ],
    },
}

export default tooltips
