import Swiper from '@/components/Swiper'
import SegmentItem from './SegmentItem'
import type { SearchKeywordByRankSegmentEntity } from '../types'

type SegmentsMobileProps = {
    segments: SearchKeywordByRankSegmentEntity[]
    setActiveSegmentIndex: (index: number) => void
}

export default function SegmentsMobile(props: SegmentsMobileProps) {
    const { segments, setActiveSegmentIndex } = props

    return (
        <div className="tw-py-3">
            <Swiper.Container
                onSlideChange={(index) => {
                    setActiveSegmentIndex(index)
                }}
            >
                {segments.map((entity, index) => (
                    // TODO: Use read id for key
                    // eslint-disable-next-line react/no-array-index-key
                    <Swiper.Slide key={`phrase-entity-${index}`} className="tw-py-3 tw-px-7">
                        <SegmentItem segment={entity} />
                    </Swiper.Slide>
                ))}
            </Swiper.Container>
        </div>
    )
}
