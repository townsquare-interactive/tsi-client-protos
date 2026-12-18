import DeviceBreakdown from '../../components/DeviceBreakdown/DeviceBreakdown'
import { TARGETING_TABS, useTargeting } from '../../contexts/TargetingTypeContext'
import Section from '@/components/Section'
import tooltips from '@/data/tooltips'
import type { SectionPayloadByTargetingType } from '../../types'
import type { DeviceTypes } from '../../components/DeviceBreakdown/components/DeviceTable'

interface DeviceBreakdownContainerProps {
    data: DeviceTypes[]
}

const sectionPayload: SectionPayloadByTargetingType = {
    [TARGETING_TABS.GEOTARGETING]: {
        title: 'Geotargeting Device Breakdown',
        tooltip: tooltips.geotargetingDeviceBreakdown,
    },
    [TARGETING_TABS.RETARGETING]: {
        title: 'Retargeting Device Breakdown',
        tooltip: tooltips.retargetingDeviceBreakdown,
    },
}

export default function DeviceBreakdownContainer(props: DeviceBreakdownContainerProps) {
    const { data } = props
    const { targetingType } = useTargeting()
    const section = sectionPayload[targetingType]

    return (
        <Section.Container title={section.title} tooltip={section.tooltip}>
            <DeviceBreakdown data={data} />
        </Section.Container>
    )
}
