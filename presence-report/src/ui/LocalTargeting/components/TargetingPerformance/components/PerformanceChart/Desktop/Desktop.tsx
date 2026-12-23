import { ResponsiveContainer, ComposedChart, Line, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts'
import type { ApiResponsePerformanceChart } from '@/types/api'
import { getFillColor } from '../../../helpers/getFillColor'
import { CustomTooltip } from './CustomTooltip'

export type PerformanceProps = {
    data: ApiResponsePerformanceChart['targetingType']['geotargeting'] | ApiResponsePerformanceChart['targetingType']['retargeting']
    activeTooltipIndex?: number | undefined
}

export default function PerformanceDesktop(props: PerformanceProps) {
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
                        tick={{
                            stroke: `${xAxisLabelColor}`,
                        }}
                        style={{
                            fontFamily: 'SF Pro Text, sans-serif',
                            fontWeight: 'lighter',
                            fontSize: '12px',
                        }}
                    />
                    <YAxis
                        yAxisId={1}
                        dataKey="ctr"
                        label={{ value: 'CTR', position: 'top', fill: '#D87303', fontSize: '14px', fontWeight: 'bold' }}
                        padding={{ top: 20 }}
                        axisLine={false}
                        tick={{ stroke: '#D87303' }}
                        tickSize={0}
                        tickMargin={12}
                        tickCount={8}
                        style={{
                            fontFamily: 'SF Pro Text, sans-serif',
                            fontWeight: 'lighter',
                            fontSize: '14px',
                        }}
                        tickFormatter={(value) =>
                            new Intl.NumberFormat('en-US', {
                                notation: 'compact',
                                compactDisplay: 'short',
                                style: 'percent',
                                minimumFractionDigits: 0,
                                maximumFractionDigits: 2,
                            }).format(value)
                        }
                    />
                    <YAxis
                        yAxisId={2}
                        dataKey="clicks"
                        label={{ value: 'CLKS', position: 'top', fill: `${barColor}`, fontSize: '14px', fontWeight: 'bold' }}
                        padding={{ top: 20 }}
                        axisLine={false}
                        tick={{ stroke: `${barColor}` }}
                        tickMargin={16}
                        tickCount={8}
                        allowDecimals={false}
                        style={{
                            fontFamily: 'SF Pro Text, sans-serif',
                            fontWeight: 'lighter',
                            fontSize: '14px',
                        }}
                    />
                    <YAxis
                        yAxisId={3}
                        dataKey="impressions"
                        label={{ value: 'IMP', position: 'top', fill: '#06A1BC', fontSize: '14px', fontWeight: 'bold' }}
                        padding={{ top: 20 }}
                        axisLine={false}
                        tick={{ stroke: '#06A1BC' }}
                        tickMargin={16}
                        tickCount={8}
                        tickFormatter={(value) =>
                            new Intl.NumberFormat('en-US', {
                                notation: 'compact',
                                compactDisplay: 'short',
                                minimumFractionDigits: 0,
                                maximumFractionDigits: 0,
                            }).format(value)
                        }
                        allowDecimals={false}
                        style={{
                            fontFamily: 'SF Pro Text, sans-serif',
                            fontWeight: 'lighter',
                            fontSize: '14px',
                        }}
                    />
                    <Tooltip content={<CustomTooltip />} defaultIndex={activeTooltipIndex} />
                    <Bar dataKey="impressions" barSize={25} fill="#06A1BC" stackId="a" yAxisId={3} radius={[5, 5, 0, 0]} />
                    <Bar dataKey="clicks" barSize={25} fill={barColor} stackId="a" yAxisId={2} radius={[5, 5, 0, 0]} />
                    <Line dataKey="ctr" stroke="#D87303" strokeWidth={1.2} yAxisId={1} />
                </ComposedChart>
            </ResponsiveContainer>
        </div>
    )
}
