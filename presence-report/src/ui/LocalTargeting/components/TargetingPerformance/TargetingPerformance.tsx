import { useState } from 'react'
import Card from '@/components/Card'
import type { ApiResponsePerformanceChart } from '@/types/api'
import PerformanceChart from './components/PerformanceChart'
import { useGreater } from '@/hooks/useBreakpoint'
import PerformanceTable from './components/PerformanceTable'

export type PerformanceChartProps = {
    data: ApiResponsePerformanceChart['targetingType']['geotargeting'] | ApiResponsePerformanceChart['targetingType']['retargeting']
}

export default function TargetingPerformance(props: PerformanceChartProps) {
    const { data } = props
    const isTabletOrDesktop = useGreater('md')
    const [activeTooltipIndex, setActiveTooltip] = useState<number | undefined>(0)

    return (
        <>
            <Card.Container className="!tw-bg-slate-50 tw-rounded-b-none tw-border-b tw-pt-6 tw-px-2 tw-border-slate-200 dark:!tw-bg-base-950  dark:tw-border-slate-700">
                {isTabletOrDesktop ? (
                    <PerformanceChart.Desktop data={data} activeTooltipIndex={activeTooltipIndex} />
                ) : (
                    <PerformanceChart.Mobile data={data} activeTooltipIndex={activeTooltipIndex} />
                )}
            </Card.Container>
            <Card.Container className="tw-rounded-t-none">
                {isTabletOrDesktop ? (
                    <PerformanceTable.Desktop data={data} setActiveTooltipIndex={setActiveTooltip} />
                ) : (
                    <PerformanceTable.Mobile data={data} setActiveTooltipIndex={setActiveTooltip} />
                )}
            </Card.Container>
        </>
    )
}
