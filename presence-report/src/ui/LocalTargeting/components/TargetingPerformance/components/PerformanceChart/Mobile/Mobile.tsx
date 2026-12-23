import { ResponsiveContainer, ComposedChart, Line, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts'
import type { ApiResponsePerformanceChart } from '@/types/api'
import { getFillColor } from '../../../helpers/getFillColor'

export type PerformanceProps = {
    data: ApiResponsePerformanceChart['targetingType']['geotargeting'] | ApiResponsePerformanceChart['targetingType']['retargeting']
    activeTooltipIndex?: number | undefined
}

export default function PerformanceMobile(props: PerformanceProps) {
    const { data, activeTooltipIndex } = props
    const CHART_HEIGHT = 400

    // Prototype: the dark mode grays follow the slates in global.css
    const barColor = getFillColor('rgb(var(--slate-200))', '#1E293B')
    const gridLineColor = getFillColor('rgb(var(--slate-800))', '#E2E8F0')
    const xAxisLabelColor = getFillColor('rgb(var(--slate-300))', '#475569')

    return (
        <div style={{ height: CHART_HEIGHT }} className="tw-w-full tw-pt-6">
            <ResponsiveContainer>
                <ComposedChart
                    width={1060}
                    height={CHART_HEIGHT}
                    data={data}
                    margin={{
                        top: 20,
                        right: 20,
                        bottom: 20,
                        left: 10,
                    }}
                >
                    <CartesianGrid stroke={gridLineColor} vertical={false} />
                    <XAxis
                        dataKey="month"
                        tickLine={false}
                        interval={0}
                        tick={{
                            width: '50px',
                            stroke: `${xAxisLabelColor}`,
                        }}
                        style={{ fontFamily: 'SF Pro Text, sans-serif', fontWeight: 'lighter', fontSize: '10px' }}
                    />
                    <Tooltip defaultIndex={activeTooltipIndex} cursor={{ stroke: '#30B4CB30', strokeWidth: 40 }} wrapperStyle={{ display: 'none' }} />
                    <YAxis yAxisId={1} dataKey="ctr" axisLine={false} hide={true} />
                    <YAxis yAxisId={2} dataKey="clicks" axisLine={false} hide={true} />
                    <YAxis yAxisId={3} dataKey="impressions" axisLine={false} hide={true} />
                    <Bar dataKey="impressions" barSize={12} fill="#06A1BC" stackId="a" yAxisId={3} radius={[3, 3, 0, 0]} activeBar={true} />
                    <Bar dataKey="clicks" barSize={12} fill={barColor} stackId="a" yAxisId={2} radius={[3, 3, 0, 0]} />
                    <Line dataKey="ctr" stroke="#D87303" strokeWidth={1.2} yAxisId={1} />
                </ComposedChart>
            </ResponsiveContainer>
        </div>
    )
}
