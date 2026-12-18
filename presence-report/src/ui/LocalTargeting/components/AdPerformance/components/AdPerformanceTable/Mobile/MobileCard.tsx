import Swiper from '@/components/Swiper'
import type { AdPerformance } from '../types'
import MobileCardItem from './MobileCardItem'

type MobileCardProps = {
    data: AdPerformance[]
    setTable: (arg: boolean) => void
    setActiveTooltipIndex: (index: number) => void
}

export default function MobileCard(props: MobileCardProps) {
    const { data, setTable, setActiveTooltipIndex } = props

    return (
        <div className="tw-py-3">
            <Swiper.Container
                onSlideChange={(index) => {
                    setActiveTooltipIndex(index)
                }}
            >
                {data.map((item, index) => (
                    <Swiper.Slide key={`ad-performance-${index}`} className="tw-py-3 tw-px-7">
                        <MobileCardItem data={item} setTable={setTable} />
                    </Swiper.Slide>
                ))}
            </Swiper.Container>
        </div>
    )
}
