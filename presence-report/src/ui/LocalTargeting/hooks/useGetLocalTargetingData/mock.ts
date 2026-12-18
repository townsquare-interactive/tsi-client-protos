export interface ClientReportingDevice {
    id: string
    impressions_30d: number
    clicks_30d: number
    ctr_30d: number
    device: string
    tactic: string
}

export interface ClientReportingGeo {
    id: string
    city: string
    state: string
    geo_clicks: number
    impressions: number
    day: string
    tactic: string
}

export interface ClientReportingCampaign {
    id: string
    impressions_30d: number
    clicks_30d: number
    ctr_30d: number
    tactic: string
}

export interface ClientReporting {
    device: ClientReportingDevice[]
    geo: ClientReportingGeo[]
    campaign: ClientReportingCampaign[]
}

export const mockClientReportingDevices: ClientReportingDevice[] = [
    {
        id: '69160fa7263c9d95c0bdee50',
        device: 'Mobile',
        clicks_30d: 1850,
        impressions_30d: 38542,
        ctr_30d: 0.048,
        tactic: 'Local',
    },
    {
        id: '69160fa5263c9d95c0bdee4e',
        device: 'Mobile',
        clicks_30d: 2100,
        impressions_30d: 50000,
        ctr_30d: 0.042,
        tactic: 'Local',
    },
    {
        id: '69160fa5263c9d95c0bdee4c',
        device: 'Tablet',
        clicks_30d: 350,
        impressions_30d: 12500,
        ctr_30d: 0.028,
        tactic: 'Local',
    },
    {
        id: '69160fa5263c9d95c0bdee4f',
        device: 'Desktop',
        clicks_30d: 1250,
        impressions_30d: 35714,
        ctr_30d: 0.035,
        tactic: 'Local',
    },
    {
        id: '69160fa5263c9d95c0bdee4d',
        device: 'Desktop',
        clicks_30d: 890,
        impressions_30d: 28710,
        ctr_30d: 0.031,
        tactic: 'Local',
    },
]

export const mockClientReportingGeos: ClientReportingGeo[] = [
    {
        id: '69160fa7263c9d95c0bdee56',
        city: 'Seattle',
        state: 'WA',
        geo_clicks: 290,
        impressions: 7200,
        day: '2025-09-19T00:00:00.000Z',
        tactic: 'Local',
    },
    {
        id: '69160fa7263c9d95c0bdee52',
        city: 'San Francisco',
        state: 'CA',
        geo_clicks: 320,
        impressions: 8900,
        day: '2025-09-19T00:00:00.000Z',
        tactic: 'Local',
    },
    {
        id: '69160fa7263c9d95c0bdee53',
        city: 'Los Angeles',
        state: 'CA',
        geo_clicks: 450,
        impressions: 12500,
        day: '2025-09-19T00:00:00.000Z',
        tactic: 'Local',
    },
    {
        id: '69160fa7263c9d95c0bdee55',
        city: 'New York',
        state: 'NY',
        geo_clicks: 580,
        impressions: 15200,
        day: '2025-09-19T00:00:00.000Z',
        tactic: 'Local',
    },
    {
        id: '69160fa7263c9d95c0bdee54',
        city: 'Chicago',
        state: 'IL',
        geo_clicks: 420,
        impressions: 10200,
        day: '2025-09-19T00:00:00.000Z',
        tactic: 'Local',
    },
]

export const mockClientReportingCampaigns: ClientReportingCampaign[] = [
    {
        id: '693066809f39a351f7a8c37b',
        clicks_30d: 0,
        impressions_30d: 9591,
        ctr_30d: 0.0008341153164424981,
        tactic: 'Local',
    },
    {
        id: '693066809f39a351f7a8c1f9',
        clicks_30d: 0,
        impressions_30d: 245,
        ctr_30d: 0,
        tactic: 'Local',
    },
]

export const mockClientReporting: ClientReporting = {
    device: mockClientReportingDevices,
    geo: mockClientReportingGeos,
    campaign: mockClientReportingCampaigns,
}
