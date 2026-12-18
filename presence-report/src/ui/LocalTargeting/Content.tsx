import Section from '@/components/Section'
import tooltips from '@/data/tooltips'

import DeviceBreakdownContainer from './containers/DeviceBreakdown/DeviceBreakdownContainer'
import { useGetLocalTargetingData } from './hooks/useGetLocalTargetingData'
import { getSummary } from './helpers/getSummary'
import { getTopGeo } from './helpers/getTopGeo'
import LocalTargetSummary from './components/Summary/LocalTargetSummary'
import TargetingProvider, { TARGETING_TABS, useTargeting, type SelectedTargetingTab } from './contexts/TargetingTypeContext'
import AdLocationsContainer from './containers/AdLocations/AdLocationsContainer'
import { getDataForSections } from './helpers/getDataForSections'
import TargetingTypeTabs from './components/TargetingTypeTabs'
import AdPerformanceContainer from './containers/AdPerformance/AdPerformanceContainer'
import EmptyState from './EmptyState'

// import PerformanceChartContainer from './containers/PerformanceChart/PerformanceChartContainer'

const TABS = [
    {
        type: TARGETING_TABS.GEOTARGETING,
        label: 'Geotargeting',
    },
    {
        type: TARGETING_TABS.RETARGETING,
        label: 'Retargeting',
    },
]

type DataByTab = Record<SelectedTargetingTab, ReturnType<typeof getDataForSections>>

type ContentProps = {
    data: DataByTab
}

const Content = (props: ContentProps) => {
    const { data } = props
    const { targetingType } = useTargeting()
    const activeSection = data[targetingType]
    const dataBySections = activeSection.data

    return (
        <>
            {/* TODO: Uncomment when backend will return data */}
            {/* <PerformanceChartContainer /> */}

            {dataBySections.deviceBreakdown.length > 0 && <DeviceBreakdownContainer data={dataBySections.deviceBreakdown} />}
            {dataBySections.adLocations.length > 0 && <AdLocationsContainer data={dataBySections.adLocations} />}
            {dataBySections.adPerformance.length > 0 && <AdPerformanceContainer data={dataBySections.adPerformance} />}
        </>
    )
}

export default function Container() {
    const result = useGetLocalTargetingData()
    const data = result.data?.data?.clientReporting ?? null

    if (!data) {
        return <EmptyState />
    }

    const device = data.device ?? []
    const geo = data.geo ?? []
    const campaign = data.campaign ?? []
    const hasSummaryData = device.length > 0 || geo.length > 0

    const dataByTabs = TABS.reduce((acc, tab) => {
        acc[tab.type] = getDataForSections({
            device,
            geo,
            campaign,
            targetingType: tab.type,
        })

        return acc
    }, {} as DataByTab)

    const filledTabs = TABS.filter((tab) => dataByTabs[tab.type].isFilled)
    const defaultTab = filledTabs[0]?.type ?? TARGETING_TABS.GEOTARGETING

    if (!hasSummaryData && filledTabs.length === 0) {
        return <EmptyState />
    }

    return (
        <TargetingProvider defaultTab={defaultTab}>
            <div className="tw-space-y-16">
                {hasSummaryData && (
                    <Section.Container title="Summary" tooltip={tooltips.localTargetingSummary}>
                        <LocalTargetSummary
                            data={{
                                total: getSummary(device, 'all'),
                                mobile: getSummary(device, 'mobile'),
                                desktop: getSummary(device, 'desktop'),
                                topGeo: getTopGeo(geo),
                            }}
                        />
                    </Section.Container>
                )}

                <TargetingTypeTabs tabs={filledTabs} />
                <Content data={dataByTabs} />
            </div>
        </TargetingProvider>
    )
}
