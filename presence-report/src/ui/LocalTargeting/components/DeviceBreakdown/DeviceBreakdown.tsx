import { useGreater } from '@/hooks/useBreakpoint'
import { useState } from 'react'
import Card from '@/components/Card'
import DeviceTable, { type DeviceTypes } from './components/DeviceTable'
import DeviceChart from './components/DeviceChart/DeviceChart'
import { MAX_SEGMENTS_COUNT } from './constants'

export type DeviceTableProps = {
    data: DeviceTypes[]
}

export default function DeviceBreakdown(props: DeviceTableProps) {
    const { data } = props
    const isTabletOrDesktop = useGreater('md')
    const [activeTooltipIndex, setActiveTooltipIndex] = useState(isTabletOrDesktop ? -1 : 0)

    const handleSetActiveTooltipIndex = (index: number) => {
        if (index >= MAX_SEGMENTS_COUNT) {
            setActiveTooltipIndex(MAX_SEGMENTS_COUNT - 1)
        } else {
            setActiveTooltipIndex(index)
        }
    }

    return (
        <Card.Container className="tw-overflow-hidden">
            <div className="tw-flex tw-flex-col lg:tw-flex-row">
                <div className="tw-basis-[420px] lg:tw-basis-[585px] tw-p-6 tw-flex tw-items-center tw-justify-center tw-border-b lg:tw-border-r lg:tw-border-b-0 tw-border-primary-light dark:tw-border-primary-dark tw-bg-slate-50 dark:tw-bg-slate-950">
                    <DeviceChart segments={data} activeTooltipIndex={activeTooltipIndex} />
                </div>
                <div className="tw-flex-1 md:tw-hidden">
                    <DeviceTable.Mobile data={data} setActiveTooltipIndex={handleSetActiveTooltipIndex} />
                </div>
                <div className="tw-hidden md:tw-flex md:tw-flex-1">
                    <DeviceTable.Desktop data={data} setActiveTooltipIndex={handleSetActiveTooltipIndex} />
                </div>
            </div>
        </Card.Container>
    )
}
