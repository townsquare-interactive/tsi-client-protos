import Card from '@/components/Card'
import Segments, { type SearchKeywordByRankSegmentEntity } from './components/Segments'
import { useState } from 'react'
import SegmentsChart from './components/SegmentsChart'
import { useGreater } from '@/hooks/useBreakpoint'

type SearchKeywordByRankProps = {
    segments: SearchKeywordByRankSegmentEntity[]
}

export default function SearchKeywordByRank(props: SearchKeywordByRankProps) {
    const { segments } = props
    const isTabletOrDesktop = useGreater('md')
    const [activeSegmentIndex, setActiveSegmentIndex] = useState(isTabletOrDesktop ? -1 : 0)

    return (
        <Card.Container className="tw-overflow-hidden">
            <div className="tw-flex tw-flex-col lg:tw-flex-row">
                <div className="tw-basis-[420px] lg:tw-basis-[555px] lg:tw-min-h-[420px] tw-p-6 tw-flex tw-items-center tw-justify-center tw-border-b lg:tw-border-r lg:tw-border-b-0 tw-border-primary-light dark:tw-border-primary-dark tw-bg-slate-50 dark:tw-bg-slate-950">
                    <SegmentsChart segments={segments} activeSegmentIndex={activeSegmentIndex} />
                </div>

                {/* MOBILE */}
                <div className="tw-flex-1 lg:tw-hidden">
                    <Segments.Mobile segments={segments} setActiveSegmentIndex={setActiveSegmentIndex} />
                </div>

                {/* DESKTOP */}
                <div className="tw-hidden lg:tw-flex md:tw-flex-1">
                    <Segments.Desktop segments={segments} setActiveSegmentIndex={setActiveSegmentIndex} />
                </div>
            </div>
        </Card.Container>
    )
}
