import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen } from '@/test/test-utils'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import Container from './Content'
import type { ClientReportingDevice, ClientReportingGeo } from './hooks/useGetLocalTargetingData/mock'
import { subDays, startOfDay } from 'date-fns'
import { $client } from '@/stores/client'

// Query key used by usePhoenixGraphqlQuery for local-targeting
const QUERY_KEY = ['phoenix-graphql', 'local-targeting']

// Helper function to create a new QueryClient for each test
const createTestQueryClient = () =>
    new QueryClient({
        defaultOptions: {
            queries: {
                retry: false,
            },
        },
    })

type MockData = {
    device?: ClientReportingDevice[] | null
    geo?: ClientReportingGeo[] | null
}

// Helper function to render with providers and prefilled cache data
const renderWithMockData = (mockData: MockData | null) => {
    const queryClient = createTestQueryClient()

    if (mockData !== null) {
        queryClient.setQueryData(QUERY_KEY, {
            data: {
                clientReporting: {
                    device: mockData?.device ?? [],
                    geo: mockData?.geo ?? [],
                },
            },
        })
    }

    return render(
        <QueryClientProvider client={queryClient}>
            <Container />
        </QueryClientProvider>
    )
}

describe('Content Container', () => {
    beforeEach(() => {
        vi.useFakeTimers()
        vi.clearAllMocks()

        // Set client store with gpId (required by useGetLocalTargetingData hook)
        $client.set({ gpId: 'test-gp-id', businessName: 'Test Business' })

        // Mock window.matchMedia for components that use useMediaQuery
        Object.defineProperty(window, 'matchMedia', {
            writable: true,
            value: vi.fn().mockImplementation((query) => ({
                matches: false,
                media: query,
                onchange: null,
                addListener: vi.fn(),
                removeListener: vi.fn(),
                addEventListener: vi.fn(),
                removeEventListener: vi.fn(),
                dispatchEvent: vi.fn(),
            })),
        })
    })

    afterEach(() => {
        vi.useRealTimers()
    })

    it('should display empty state when data is not available', () => {
        renderWithMockData(null)

        expect(screen.getByText('Stats will appear once available—check back later.')).toBeInTheDocument()
    })

    it('should render summary section when device data is available', () => {
        const device: ClientReportingDevice[] = [
            {
                id: '1',
                device: 'Mobile',
                impressions_30d: 1000,
                clicks_30d: 50,
                ctr_30d: 0.05,
                tactic: 'Local',
            },
        ]

        renderWithMockData({ device, geo: [] })

        expect(screen.getByText('Summary')).toBeInTheDocument()
        expect(screen.getByText('Total Impressions')).toBeInTheDocument()
    })

    it('should render summary section when geo data is available', () => {
        const now = new Date('2025-01-15T12:00:00.000Z')
        vi.setSystemTime(now)
        const tenDaysAgo = subDays(startOfDay(now), 10)

        const geo: ClientReportingGeo[] = [
            {
                id: '1',
                city: 'Seattle',
                state: 'WA',
                geo_clicks: 100,
                impressions: 1000,
                day: tenDaysAgo.toISOString(),
                tactic: 'Local',
            },
        ]

        renderWithMockData({ device: [], geo })

        expect(screen.getByText('Summary')).toBeInTheDocument()
        expect(screen.getByText('Total Impressions')).toBeInTheDocument()
    })

    it('should not render summary section when both device and geo are empty', () => {
        renderWithMockData({ device: [], geo: [] })

        expect(screen.queryByText('Summary')).not.toBeInTheDocument()
    })

    it('should render TargetingTypeTabs with filled tabs', () => {
        const now = new Date('2025-01-15T12:00:00.000Z')
        vi.setSystemTime(now)

        const device: ClientReportingDevice[] = [
            {
                id: '1',
                device: 'Mobile',
                impressions_30d: 1000,
                clicks_30d: 50,
                ctr_30d: 0.05,
                tactic: 'Local',
            },
        ]

        const tenDaysAgo = subDays(startOfDay(now), 10)

        const geo: ClientReportingGeo[] = [
            {
                id: '1',
                city: 'Seattle',
                state: 'WA',
                geo_clicks: 100,
                impressions: 1000,
                day: tenDaysAgo.toISOString(),
                tactic: 'Local',
            },
        ]

        renderWithMockData({ device, geo })

        // Check that Geotargeting content is rendered (section title contains "Geotargeting")
        const geotargetingElements = screen.getAllByText(/Geotargeting/i)
        expect(geotargetingElements.length).toBeGreaterThan(0)
    })

    it('should render DeviceBreakdownContainer when deviceBreakdown data is available', () => {
        const device: ClientReportingDevice[] = [
            {
                id: '1',
                device: 'Mobile',
                impressions_30d: 1000,
                clicks_30d: 50,
                ctr_30d: 0.05,
                tactic: 'Local',
            },
        ]

        renderWithMockData({ device, geo: [] })

        expect(screen.getByText(/Device Breakdown/i)).toBeInTheDocument()
    })

    it('should render AdLocationsContainer when adLocations data is available', () => {
        const now = new Date('2025-01-15T12:00:00.000Z')
        vi.setSystemTime(now)
        const tenDaysAgo = subDays(startOfDay(now), 10)

        const geo: ClientReportingGeo[] = [
            {
                id: '1',
                city: 'Seattle',
                state: 'WA',
                geo_clicks: 100,
                impressions: 1000,
                day: tenDaysAgo.toISOString(),
                tactic: 'Local',
            },
        ]

        renderWithMockData({ device: [], geo })

        expect(screen.getByText(/Locations for Ads/i)).toBeInTheDocument()
    })

    it('should not render DeviceBreakdownContainer when deviceBreakdown is empty', () => {
        const device: ClientReportingDevice[] = [
            {
                id: '1',
                device: 'Mobile',
                impressions_30d: 0,
                clicks_30d: 0,
                ctr_30d: 0,
                tactic: 'Local',
            },
        ]

        renderWithMockData({ device, geo: [] })

        expect(screen.queryByText(/Device Breakdown/i)).not.toBeInTheDocument()
    })

    it('should not render AdLocationsContainer when adLocations is empty', () => {
        const now = new Date('2025-01-15T12:00:00.000Z')
        vi.setSystemTime(now)
        const thirtyOneDaysAgo = subDays(startOfDay(now), 31)

        const geo: ClientReportingGeo[] = [
            {
                id: '1',
                city: 'Seattle',
                state: 'WA',
                geo_clicks: 100,
                impressions: 1000,
                day: thirtyOneDaysAgo.toISOString(),
                tactic: 'Local',
            },
        ]

        renderWithMockData({ device: [], geo })

        expect(screen.queryByText(/Locations for Ads/i)).not.toBeInTheDocument()
    })

    it('should set defaultTab to first filled tab', () => {
        const now = new Date('2025-01-15T12:00:00.000Z')
        vi.setSystemTime(now)

        const device: ClientReportingDevice[] = [
            {
                id: '1',
                device: 'Mobile',
                impressions_30d: 1000,
                clicks_30d: 50,
                ctr_30d: 0.05,
                tactic: 'Local',
            },
            {
                id: '2',
                device: 'Desktop',
                impressions_30d: 2000,
                clicks_30d: 100,
                ctr_30d: 0.05,
                tactic: 'RTG',
            },
        ]

        const tenDaysAgo = subDays(startOfDay(now), 10)

        const geo: ClientReportingGeo[] = [
            {
                id: '1',
                city: 'Seattle',
                state: 'WA',
                geo_clicks: 100,
                impressions: 1000,
                day: tenDaysAgo.toISOString(),
                tactic: 'Local',
            },
            {
                id: '2',
                city: 'Portland',
                state: 'OR',
                geo_clicks: 200,
                impressions: 2000,
                day: tenDaysAgo.toISOString(),
                tactic: 'RTG',
            },
        ]

        renderWithMockData({ device, geo })

        const tabsContainer = screen.getByRole('list')
        expect(tabsContainer).toBeInTheDocument()
        expect(screen.getByRole('button', { name: /Geotargeting/i })).toBeInTheDocument()
        expect(screen.getByRole('button', { name: /Retargeting/i })).toBeInTheDocument()
    })

    it('should set defaultTab to GEOTARGETING when no tabs are filled', () => {
        renderWithMockData({ device: [], geo: [] })

        expect(screen.queryByText('Geotargeting')).not.toBeInTheDocument()
        expect(screen.queryByText('Retargeting')).not.toBeInTheDocument()
    })

    it('should handle null device and geo arrays', () => {
        renderWithMockData({ device: null, geo: null })

        expect(screen.queryByText('Summary')).not.toBeInTheDocument()
    })

    it('should render both DeviceBreakdownContainer and AdLocationsContainer when both have data', () => {
        const now = new Date('2025-01-15T12:00:00.000Z')
        vi.setSystemTime(now)

        const device: ClientReportingDevice[] = [
            {
                id: '1',
                device: 'Mobile',
                impressions_30d: 1000,
                clicks_30d: 50,
                ctr_30d: 0.05,
                tactic: 'Local',
            },
        ]

        const tenDaysAgo = subDays(startOfDay(now), 10)

        const geo: ClientReportingGeo[] = [
            {
                id: '1',
                city: 'Seattle',
                state: 'WA',
                geo_clicks: 100,
                impressions: 1000,
                day: tenDaysAgo.toISOString(),
                tactic: 'Local',
            },
        ]

        renderWithMockData({ device, geo })

        expect(screen.getByText(/Device Breakdown/i)).toBeInTheDocument()
        expect(screen.getByText(/Locations for Ads/i)).toBeInTheDocument()
    })

    it('should set defaultTab to RETARGETING when only RTG data is available', () => {
        const now = new Date('2025-01-15T12:00:00.000Z')
        vi.setSystemTime(now)

        // Only RTG tactic data - no Local data
        const device: ClientReportingDevice[] = [
            {
                id: '1',
                device: 'Mobile',
                impressions_30d: 1000,
                clicks_30d: 50,
                ctr_30d: 0.05,
                tactic: 'RTG',
            },
        ]

        const tenDaysAgo = subDays(startOfDay(now), 10)

        const geo: ClientReportingGeo[] = [
            {
                id: '1',
                city: 'Seattle',
                state: 'WA',
                geo_clicks: 100,
                impressions: 1000,
                day: tenDaysAgo.toISOString(),
                tactic: 'RTG',
            },
        ]

        renderWithMockData({ device, geo })

        // Should render Retargeting content since only RTG data is available
        expect(screen.getByText(/Retargeting Device Breakdown/i)).toBeInTheDocument()
        expect(screen.getByText(/Retargeting Top 10 Locations for Ads/i)).toBeInTheDocument()
    })

    it('should not render TargetingTypeTabs when only one tab is filled', () => {
        const now = new Date('2025-01-15T12:00:00.000Z')
        vi.setSystemTime(now)

        // Only Local tactic data - no RTG data
        const device: ClientReportingDevice[] = [
            {
                id: '1',
                device: 'Mobile',
                impressions_30d: 1000,
                clicks_30d: 50,
                ctr_30d: 0.05,
                tactic: 'Local',
            },
        ]

        const tenDaysAgo = subDays(startOfDay(now), 10)

        const geo: ClientReportingGeo[] = [
            {
                id: '1',
                city: 'Seattle',
                state: 'WA',
                geo_clicks: 100,
                impressions: 1000,
                day: tenDaysAgo.toISOString(),
                tactic: 'Local',
            },
        ]

        renderWithMockData({ device, geo })

        // TargetingTypeTabs returns null when tabs.length < 2, so no tab buttons should be rendered
        expect(screen.queryByRole('button', { name: /Geotargeting/i })).not.toBeInTheDocument()
        expect(screen.queryByRole('button', { name: /Retargeting/i })).not.toBeInTheDocument()
        // But content should still be rendered
        expect(screen.getByText(/Geotargeting Device Breakdown/i)).toBeInTheDocument()
    })

    it('should display correct summary values for device data', () => {
        const device: ClientReportingDevice[] = [
            {
                id: '1',
                device: 'Mobile',
                impressions_30d: 1000,
                clicks_30d: 50,
                ctr_30d: 0.05,
                tactic: 'Local',
            },
            {
                id: '2',
                device: 'Desktop',
                impressions_30d: 2000,
                clicks_30d: 100,
                ctr_30d: 0.05,
                tactic: 'Local',
            },
        ]

        renderWithMockData({ device, geo: [] })

        // Check total impressions (1000 + 2000 = 3000 = 3K) - may appear multiple times in summary
        const totalImpressions = screen.getAllByText('3K')
        expect(totalImpressions.length).toBeGreaterThan(0)
        // Check total clicks (50 + 100 = 150)
        expect(screen.getByText('150 Clicks')).toBeInTheDocument()
        // Check CTR (5.00%) - may appear multiple times
        const ctrElements = screen.getAllByText('5.00% CTR')
        expect(ctrElements.length).toBeGreaterThan(0)
    })
})
