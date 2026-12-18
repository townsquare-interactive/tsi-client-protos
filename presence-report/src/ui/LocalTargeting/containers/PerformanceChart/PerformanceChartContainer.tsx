import tooltips from '@/data/tooltips'
import TargetingPerformance from '../../components/TargetingPerformance/TargetingPerformance'
import { TARGETING_TABS, useTargeting } from '../../contexts/TargetingTypeContext'
import type { SectionPayloadByTargetingType } from '../../types'
import Section from '@/components/Section'
import { mockedPerformaceChartData } from '../../data/mockedLocalTargetingData'

const sectionPayload: SectionPayloadByTargetingType = {
    [TARGETING_TABS.GEOTARGETING]: {
        title: 'Geotargeting Performance',
        tooltip: tooltips.geotargetingPerformance,
    },
    [TARGETING_TABS.RETARGETING]: {
        title: 'Retargeting Performance',
        tooltip: tooltips.retargetingPerformance,
    },
}

export default function PerformanceChartContainer() {
    const { targetingType } = useTargeting()
    const section = sectionPayload[targetingType]
    const response = mockedPerformaceChartData.targetingType[targetingType]

    return (
        <Section.Container title={section.title} tooltip={section.tooltip}>
            <TargetingPerformance data={response} />
        </Section.Container>
    )
}
