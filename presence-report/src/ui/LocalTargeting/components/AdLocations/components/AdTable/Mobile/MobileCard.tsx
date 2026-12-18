import Swiper from '@/components/Swiper'
import type { AdLocationsData } from '../types'
import MobileCardItem from './MobileCardItem'

type MobileCardProps = {
    entities: AdLocationsData[]
    setActiveTooltipIndex: (index: number) => void
}

export default function MobileCard(props: MobileCardProps) {
    const { entities, setActiveTooltipIndex } = props

    return (
        <div className="tw-py-3">
            <Swiper.Container
                onSlideChange={(index) => {
                    setActiveTooltipIndex(index)
                }}
            >
                {entities.map((data, index) => (
                    <Swiper.Slide key={`phrase-entity-${index}`} className="tw-py-3 tw-px-7">
                        <MobileCardItem data={data} />
                    </Swiper.Slide>
                ))}
            </Swiper.Container>
        </div>
    )
}
