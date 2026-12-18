import { useState } from 'react'
import Card from '@/components/Card'
import AdPerformanceImage from './components/AdPerformanceImage'
import AdPerformanceTable from './components/AdPerformanceTable'
import type { AdPerformance } from './components/AdPerformanceTable/types'

type AdPerformanceProps = {
    data: AdPerformance[]
}

export default function AdPerformance(props: AdPerformanceProps) {
    const { data } = props
    const [activeTooltipIndex, setActiveTooltipIndex] = useState(0)

    const handleSetActiveTooltipIndex = (index: number) => {
        if (index < 0) {
            setActiveTooltipIndex(0)

            return
        }

        setActiveTooltipIndex(index)
    }

    return (
        <Card.Container className="tw-overflow-hidden">
            <div className="tw-flex tw-flex-col lg:tw-flex-row">
                <div className="tw-basis-[242px] lg:tw-basis-[660px] tw-px-6 tw-pt-6 tw-flex tw-items-center tw-justify-center tw-border-b lg:tw-border-r lg:tw-border-b-0 tw-border-primary-light dark:tw-border-primary-dark tw-bg-slate-50 dark:tw-bg-slate-950">
                    <AdPerformanceImage activeTooltipIndex={activeTooltipIndex} />
                </div>
                <div className="tw-flex-1 md:tw-hidden">
                    <AdPerformanceTable.Mobile data={data} setActiveTooltipIndex={handleSetActiveTooltipIndex} />
                </div>
                <div className="tw-hidden md:tw-flex md:tw-flex-1">
                    <AdPerformanceTable.Desktop data={data} setActiveTooltipIndex={handleSetActiveTooltipIndex} />
                </div>
            </div>
        </Card.Container>
    )
}
