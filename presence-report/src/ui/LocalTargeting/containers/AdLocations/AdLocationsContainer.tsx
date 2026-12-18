import Section from '@/components/Section'
import AdLocations from '../../components/AdLocations/AdLocations'
import tooltips from '@/data/tooltips'
import type { AdLocationsData } from '../../components/AdLocations/components/AdTable'
import type { SectionPayloadByTargetingType } from '../../types'
import { TARGETING_TABS, useTargeting } from '../../contexts/TargetingTypeContext'

type AdLocationsContainerProps = {
    data: AdLocationsData[]
}

const sectionPayload: SectionPayloadByTargetingType = {
    [TARGETING_TABS.GEOTARGETING]: {
        title: 'Geotargeting Top 10 Locations for Ads',
        tooltip: tooltips.adLocations,
    },
    [TARGETING_TABS.RETARGETING]: {
        title: 'Retargeting Top 10 Locations for Ads',
        tooltip: tooltips.adLocations,
    },
}

export default function AdLocationsContainer(props: AdLocationsContainerProps) {
    const { data } = props
    const { targetingType } = useTargeting()
    const section = sectionPayload[targetingType]

    return (
        <Section.Container title={section.title} tooltip={section.tooltip}>
            <AdLocations data={data} />
        </Section.Container>
    )
}
