import AdPerformanceComponent from '@/ui/LocalTargeting/components/AdPerformance'
import Section from '@/components/Section'
import type { AdPerformance } from '../../components/AdPerformance/components/AdPerformanceTable'
import { TARGETING_TABS, useTargeting } from '../../contexts/TargetingTypeContext'
import type { SectionPayloadByTargetingType } from '../../types'

type AdPerformanceContainerProps = {
    data: AdPerformance[]
}

const sectionPayload: SectionPayloadByTargetingType = {
    [TARGETING_TABS.GEOTARGETING]: {
        title: 'Geotargeting Ad Performance',
    },
    [TARGETING_TABS.RETARGETING]: {
        title: 'Retargeting Ad Performance',
    },
}

export default function AdPerformanceContainer(props: AdPerformanceContainerProps) {
    const { data } = props
    const { targetingType } = useTargeting()
    const section = sectionPayload[targetingType]

    return (
        <Section.Container title={section.title}>
            <AdPerformanceComponent data={data} />
        </Section.Container>
    )
}
