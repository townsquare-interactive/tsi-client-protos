import type { ApiResponseLocalTargetingSummaryData, ApiResponsePerformanceChart, ApiTargetingData } from '@/types/api'

export const mockedApiData: ApiTargetingData = {
    summary: {
        //TODO: Add targetingType & geotargeting/retargeting
        targetingSummary: {
            impressions: {
                countByPeriod: 1470,
                totalClicks: 11,
                totalCtr: 0.0088,
            },
            desktopImpressions: {
                countByPeriod: 2112,
                deskTotalClicks: 10,
                deskCtr: 0.0047,
            },
            mobileImpressions: {
                countByPeriod: 13,
                mobileTotalClicks: 46,
                mobileCtr: 0.0091,
            },
            localTargeting: {
                topLocation: 'Charlotte, NC',
                ltImpressions: 500000,
                ltClicks: 20,
            },
        },
    },
    performance: {
        targetingType: {
            geotargeting: [
                {
                    month: 'Dec 23',
                    impressions: 2112,
                    clicks: 11,
                    ctr: 0.011,
                },
                {
                    month: 'Jan 24',
                    impressions: 5039,
                    clicks: 34,
                    ctr: 0.0098,
                },
                {
                    month: 'Feb 24',
                    impressions: 4100,
                    clicks: 24,
                    ctr: 0.0137,
                },
                {
                    month: 'Mar 24',
                    impressions: 5522,
                    clicks: 26,
                    ctr: 0.0118,
                },
                {
                    month: 'Apr 24',
                    impressions: 5920,
                    clicks: 28,
                    ctr: 0.0138,
                },
                {
                    month: 'May 24',
                    impressions: 4364,
                    clicks: 26,
                    ctr: 0.0117,
                },
                {
                    month: 'Jun 24',
                    impressions: 4588,
                    clicks: 26,
                    ctr: 0.0126,
                },
            ],
            retargeting: [
                {
                    month: 'Dec 23',
                    impressions: 4588,
                    clicks: 26,
                    ctr: 0.0126,
                },
                {
                    month: 'Jan 24',
                    impressions: 4364,
                    clicks: 26,
                    ctr: 0.0117,
                },
                {
                    month: 'Feb 24',
                    impressions: 5920,
                    clicks: 28,
                    ctr: 0.0138,
                },
                {
                    month: 'Mar 24',
                    impressions: 5522,
                    clicks: 26,
                    ctr: 0.0118,
                },
                {
                    month: 'Apr 24',
                    impressions: 4100,
                    clicks: 24,
                    ctr: 0.0137,
                },
                {
                    month: 'May 24',
                    impressions: 5039,
                    clicks: 34,
                    ctr: 0.0098,
                },
                {
                    month: 'Jun 24',
                    impressions: 2112,
                    clicks: 11,
                    ctr: 0.011,
                },
            ],
        },
    },
    deviceBreakdown: {
        targetingType: {
            geotargeting: {
                mobile: {
                    impressions: 5039,
                    clicks: 46,
                    ctr: 0.0091,
                    previous_impressions: 4039,
                },
                desktop: {
                    impressions: 2112,
                    clicks: 10,
                    ctr: 0.0047,
                    previous_impressions: 3112,
                },
                tablet: {
                    impressions: 388,
                    clicks: 3,
                    ctr: 0.0047,
                    previous_impressions: 388,
                },
                setTopBox: {
                    impressions: 388,
                    clicks: 1,
                    ctr: 0.003,
                    previous_impressions: 288,
                },
                gameConsoles: {
                    impressions: 41,
                    clicks: 0,
                    ctr: 0,
                    previous_impressions: 31,
                },
                tv: {
                    impressions: 33,
                    clicks: 0,
                    ctr: 0,
                    previous_impressions: 43,
                },
                mediaPlayers: {
                    impressions: 73,
                    clicks: 0,
                    ctr: 0,
                    previous_impressions: 43,
                },
                other: {
                    impressions: 0,
                    clicks: 0,
                    ctr: 0,
                    previous_impressions: 3,
                },
            },
            retargeting: {
                mobile: {
                    impressions: 688,
                    clicks: 46,
                    ctr: 0.0066,
                    previous_impressions: 1039,
                },
                desktop: {
                    impressions: 388,
                    clicks: 1,
                    ctr: 0.003,
                    previous_impressions: 288,
                },
                tablet: {
                    impressions: 2112,
                    clicks: 10,
                    ctr: 0.0047,
                    previous_impressions: 3112,
                },
                setTopBox: {
                    impressions: 41,
                    clicks: 0,
                    ctr: 0,
                    previous_impressions: 31,
                },
                gameConsoles: {
                    impressions: 388,
                    clicks: 3,
                    ctr: 0.0047,
                    previous_impressions: 31,
                },
                tv: {
                    impressions: 388,
                    clicks: 12,
                    ctr: 0.031,
                    previous_impressions: 388,
                },
                mediaPlayers: {
                    impressions: 0,
                    clicks: 0,
                    ctr: 0,
                    previous_impressions: 43,
                },
                other: {
                    impressions: 5039,
                    clicks: 46,
                    ctr: 0.0091,
                    previous_impressions: 4039,
                },
            },
        },
    },
    adLocations: [
        {
            region_name: 'Idaho',
            city_name: 'Garden City',
            impressions: 279,
            clicks: 0,
            lat: 43.660924,
            lon: -116.289834,
        },
        {
            region_name: 'Idaho',
            city_name: 'Nampa',
            impressions: 1162,
            clicks: 5,
            lat: 43.576582,
            lon: -116.559807,
        },
        {
            region_name: 'Idaho',
            city_name: 'Meridian',
            impressions: 1031,
            clicks: 3,
            lat: 43.612455,
            lon: -116.380116,
        },
        {
            region_name: 'Idaho',
            city_name: 'Caldwell',
            impressions: 600,
            clicks: 2,
            lat: 43.660488,
            lon: -116.683413,
        },
        {
            region_name: 'Idaho',
            city_name: 'Kuna',
            impressions: 170,
            clicks: 0,
            lat: 43.489401,
            lon: -116.418216,
        },
        {
            region_name: 'Idaho',
            city_name: 'Eagle',
            impressions: 145,
            clicks: 5,
            lat: 43.692147,
            lon: -116.356563,
        },
        {
            region_name: 'Idaho',
            city_name: 'Star',
            impressions: 110,
            clicks: 1,
            lat: 43.692773,
            lon: -116.493335,
        },
        {
            region_name: 'Idaho',
            city_name: 'Boise',
            impressions: 2386,
            clicks: 22,
            lat: 43.610326,
            lon: -116.200344,
        },
        {
            region_name: 'Idaho',
            city_name: 'Middleton',
            impressions: 108,
            clicks: 0,
            lat: 43.705774,
            lon: -116.61966,
        },
        {
            region_name: 'Idaho',
            city_name: 'Blacks Creek',
            impressions: 786,
            clicks: 9,
            lat: 43.476826,
            lon: -116.138339,
        },
        {
            region_name: 'Idaho',
            city_name: 'Wilder',
            impressions: 52,
            clicks: 3,
            lat: 43.676135,
            lon: -116.912033,
        },
    ],
    adPerformance: {
        leaderboard: {
            impressions: 5039,
            clicks: 46,
            ctr: 0.0091,
            previous_impressions: 4039,
        },
        tile: {
            impressions: 1201,
            clicks: 21,
            ctr: 0.0091,
            previous_impressions: 1000,
        },
        monster: {
            impressions: 1201,
            clicks: 91,
            ctr: 0.0091,
            previous_impressions: 1609,
        },
        skyscraper: {
            impressions: 1201,
            clicks: 4,
            ctr: 0.0091,
            previous_impressions: 920,
        },
        mobile: {
            impressions: 8900,
            clicks: 11,
            ctr: 0.0091,
            previous_impressions: 986,
        },
    },
}

export const mockedPerformaceChartData: ApiResponsePerformanceChart = {
    targetingType: {
        geotargeting: [
            {
                month: 'Dec 23',
                impressions: 2112,
                clicks: 11,
                ctr: 0.011,
            },
            {
                month: 'Jan 24',
                impressions: 5039,
                clicks: 34,
                ctr: 0.0098,
            },
            {
                month: 'Feb 24',
                impressions: 4100,
                clicks: 24,
                ctr: 0.0137,
            },
            {
                month: 'Mar 24',
                impressions: 5522,
                clicks: 26,
                ctr: 0.0118,
            },
            {
                month: 'Apr 24',
                impressions: 5920,
                clicks: 28,
                ctr: 0.0138,
            },
            {
                month: 'May 24',
                impressions: 4364,
                clicks: 26,
                ctr: 0.0117,
            },
            {
                month: 'Jun 24',
                impressions: 4588,
                clicks: 26,
                ctr: 0.0126,
            },
        ],
        retargeting: [
            {
                month: 'Dec 23',
                impressions: 4588,
                clicks: 26,
                ctr: 0.0126,
            },
            {
                month: 'Jan 24',
                impressions: 4364,
                clicks: 26,
                ctr: 0.0117,
            },
            {
                month: 'Feb 24',
                impressions: 5920,
                clicks: 28,
                ctr: 0.0138,
            },
            {
                month: 'Mar 24',
                impressions: 5522,
                clicks: 26,
                ctr: 0.0118,
            },
            {
                month: 'Apr 24',
                impressions: 4100,
                clicks: 24,
                ctr: 0.0137,
            },
            {
                month: 'May 24',
                impressions: 5039,
                clicks: 34,
                ctr: 0.0098,
            },
            {
                month: 'Jun 24',
                impressions: 2112,
                clicks: 11,
                ctr: 0.011,
            },
        ],
    },
}

export const mockedLocalTargetingData: ApiResponseLocalTargetingSummaryData = {
    targetingSummary: {
        impressions: {
            countByPeriod: 1470,
            totalClicks: 11,
            totalCtr: 0.0088,
        },
        desktopImpressions: {
            countByPeriod: 2112,
            deskTotalClicks: 10,
            deskCtr: 0.0047,
        },
        mobileImpressions: {
            countByPeriod: 13,
            mobileTotalClicks: 46,
            mobileCtr: 0.0091,
        },
        localTargeting: {
            topLocation: 'Charlotte, NC',
            ltImpressions: 500000,
            ltClicks: 20,
        },
    },
}
