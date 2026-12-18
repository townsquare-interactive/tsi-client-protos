import Swiper from '@/components/Swiper'
import type { PerformanceTable } from '../types'
import MobileCardItem from './MobileCardItem'

type MobileCardProps = {
    entities: PerformanceTable[]
    setActiveTooltipIndex: (index: number) => void
    setTable: (arg: boolean) => void
}

export default function MobileCard(props: MobileCardProps) {
    const { entities, setActiveTooltipIndex, setTable } = props

    return (
        <div className="tw-py-3">
            <Swiper.Container
                onSlideChange={(index) => {
                    setActiveTooltipIndex(index)
                }}
            >
                {entities.map((data, index) => (
                    <Swiper.Slide key={`phrase-entity-${index}`} className="tw-py-3 tw-px-7">
                        <MobileCardItem data={data} setTable={setTable} />
                    </Swiper.Slide>
                ))}
            </Swiper.Container>
        </div>
    )
}
