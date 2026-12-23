// Prototype: By the Numbers for v2. Sticky header with the date bar, then chart and table in one card, after the Geotargeting Performance module in Figma.
import { useState } from 'react'
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import clsx from 'clsx'
import Card from '@/components/Card'
import SelectDateRange from '@/components/SelectDateRange'
import { useFilters } from '@/hooks/useFilters'
import { FilterName, type PeriodFilterValue } from '@/helpers/filters/types'
import { resolvePeriod } from '@/components/SelectDateRange/helpers/resolvePeriod'
import { filterMonths, getMonthlyWins, type MonthlyWins } from '@/helpers/aiReport/monthlyWins'
import { getFillColor } from '@/ui/LocalTargeting/components/TargetingPerformance/helpers/getFillColor'
import { aiEngineNames, type AiReport } from '@/types/aiReport'
import StickyHeader, { type StickyHeaderProps } from './StickyHeader'

// The questions run once a month, so the shorter choices would only show one or two bars
export const PERIODS: PeriodFilterValue[] = ['6m', 'ytd', '1y', 'life']

const SERIES = [
    { key: 'routine', label: 'Routine', fill: '#06A1BC', dot: 'tw-text-[#06A1BC]' },
    { key: 'bespoke', label: 'Bespoke', fill: '#F69318', dot: 'tw-text-orange-500' },
] as const

const Dot = ({ className }: { className: string }) => <i aria-hidden className={clsx('fa-solid fa-circle tw-text-[8px]', className)}></i>

function ChartTooltip({ active, payload }: { active?: boolean; payload?: { payload: MonthlyWins }[] }) {
    const month = payload?.[0]?.payload

    if (!active || !month) {
        return null
    }

    return (
        <div className="tw-w-44 tw-space-y-1.5 tw-rounded tw-border tw-border-slate-200 dark:tw-border-slate-700 tw-bg-white dark:tw-bg-slate-800 tw-p-3 tw-text-sm tw-text-slate-700 dark:tw-text-slate-200 tw-shadow-md">
            <p className="tw-font-semibold tw-text-slate-900 dark:tw-text-white">{month.longLabel}</p>
            {SERIES.map(({ key, label, dot }) => (
                <p key={key} className="tw-flex tw-items-center tw-gap-2">
                    <Dot className={dot} />
                    {label}
                    <span className="tw-ml-auto tw-font-semibold">{month[key]}</span>
                </p>
            ))}
            <p className="tw-flex tw-justify-between tw-border-t tw-border-slate-100 dark:tw-border-slate-700 tw-pt-1.5 tw-font-semibold">
                Total <span>{`${month.total} of ${month.asked}`}</span>
            </p>
        </div>
    )
}

export default function WinsOverTime({ report, title, tooltip }: StickyHeaderProps & { report: AiReport }) {
    const { appliedFilters } = useFilters()
    const [activeKey, setActiveKey] = useState<string | null>(null)

    const allMonths = getMonthlyWins(report)
    const thisMonth = allMonths[allMonths.length - 1]
    const months = filterMonths(allMonths, resolvePeriod(appliedFilters[FilterName.Period], PERIODS))

    // Recharts reads each bar's opacity from its data, so hovering a table row fades the other bars too
    const chartData = months.map((month) => ({ ...month, fillOpacity: activeKey && activeKey !== month.key ? 0.35 : 1 }))

    const gridColor = getFillColor('rgb(var(--slate-800))', '#E2E8F0')
    const labelColor = getFillColor('rgb(var(--slate-300))', '#475569')
    const gapColor = getFillColor('rgb(var(--slate-900))', '#FFFFFF')

    const headerCell = 'tw-sticky tw-top-0 tw-bg-slate-50 dark:tw-bg-slate-800 tw-px-4 tw-py-3 tw-font-semibold tw-whitespace-nowrap'

    return (
        <section>
            <StickyHeader title={title} tooltip={tooltip}>
                {(isStuck) => <SelectDateRange periods={PERIODS} inHeader onDark={isStuck} className="md:tw-gap-3" />}
            </StickyHeader>
            <Card.Container>
                <div className="tw-space-y-6 tw-p-6">
                    <div className="tw-flex tw-flex-wrap tw-items-end tw-justify-between tw-gap-x-8 tw-gap-y-3">
                        <p className="tw-text-lg tw-text-slate-600 dark:tw-text-slate-300">
                            <span className="tw-text-4xl tw-font-bold tw-text-slate-900 dark:tw-text-white">{thisMonth.total}</span> of {thisMonth.asked}{' '}
                            answers went your way this month
                        </p>
                        <div className="tw-flex tw-gap-5 tw-text-sm tw-font-semibold tw-text-slate-600 dark:tw-text-slate-300">
                            {SERIES.map(({ key, label, dot }) => (
                                <span key={key} className="tw-flex tw-items-center tw-gap-2">
                                    <Dot className={dot} />
                                    {label} questions
                                </span>
                            ))}
                        </div>
                    </div>

                    {months.length > 0 ? (
                        <div className="tw-h-[170px]">
                            <ResponsiveContainer>
                                <BarChart
                                    data={chartData}
                                    margin={{ top: 8, right: 0, bottom: 0, left: -28 }}
                                    onMouseMove={(state) => setActiveKey(state.activePayload?.[0]?.payload.key ?? null)}
                                    onMouseLeave={() => setActiveKey(null)}
                                >
                                    <CartesianGrid stroke={gridColor} vertical={false} />
                                    <XAxis dataKey="label" tickLine={false} axisLine={{ stroke: labelColor }} tick={{ fill: labelColor, fontSize: 12 }} />
                                    <YAxis
                                        domain={[0, thisMonth.asked]}
                                        ticks={[0, 1, 2, 3].map((step) => (thisMonth.asked / 3) * step)}
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{ fill: labelColor, fontSize: 12 }}
                                    />
                                    <Tooltip content={<ChartTooltip />} cursor={false} />
                                    {SERIES.map(({ key, fill }, index) => (
                                        <Bar
                                            key={key}
                                            dataKey={key}
                                            stackId="wins"
                                            fill={fill}
                                            stroke={gapColor}
                                            strokeWidth={1}
                                            maxBarSize={44}
                                            radius={index === SERIES.length - 1 ? [4, 4, 0, 0] : 0}
                                            isAnimationActive={false}
                                        />
                                    ))}
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    ) : (
                        <p className="tw-py-16 tw-text-center tw-text-slate-600 dark:tw-text-slate-300">No questions were asked in these dates.</p>
                    )}
                </div>

                {months.length > 0 && (
                    <div className="tw-max-h-[320px] tw-overflow-auto tw-border-t tw-border-slate-200 dark:tw-border-slate-800">
                        <table className="tw-w-full tw-text-sm tw-text-slate-600 dark:tw-text-slate-300">
                            <thead>
                                <tr>
                                    <th scope="col" className={clsx(headerCell, 'tw-pl-6 tw-text-left')}>
                                        Month
                                    </th>
                                    {SERIES.map(({ key, label, dot }) => (
                                        <th key={key} scope="col" className={headerCell}>
                                            <span className="tw-inline-flex tw-items-center tw-gap-2">
                                                <Dot className={dot} />
                                                {label}
                                            </span>
                                        </th>
                                    ))}
                                    {report.run.engines.map((engine) => (
                                        <th key={engine} scope="col" className={headerCell}>
                                            {aiEngineNames[engine]}
                                        </th>
                                    ))}
                                    <th scope="col" className={clsx(headerCell, 'tw-pr-6')}>
                                        Total
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="tw-text-center">
                                {[...months].reverse().map((month) => (
                                    <tr
                                        key={month.key}
                                        onMouseEnter={() => setActiveKey(month.key)}
                                        onMouseLeave={() => setActiveKey(null)}
                                        className={clsx(
                                            'tw-border-t tw-border-slate-100 dark:tw-border-slate-800 tw-transition-colors',
                                            activeKey === month.key && 'tw-bg-cyan-50 dark:tw-bg-slate-800'
                                        )}
                                    >
                                        <th
                                            scope="row"
                                            className="tw-whitespace-nowrap tw-py-3 tw-pl-6 tw-pr-4 tw-text-left tw-font-semibold tw-text-slate-900 dark:tw-text-white"
                                        >
                                            {month.longLabel}
                                            {month.isSample && <span className="tw-ml-2 tw-text-xs tw-font-normal tw-text-slate-500">Sample</span>}
                                        </th>
                                        {SERIES.map(({ key }) => (
                                            <td key={key} className="tw-px-4 tw-py-3">
                                                {month[key]}
                                            </td>
                                        ))}
                                        {report.run.engines.map((engine) => (
                                            <td key={engine} className="tw-px-4 tw-py-3">
                                                {month.byEngine[engine] ?? 0}
                                            </td>
                                        ))}
                                        <td className="tw-whitespace-nowrap tw-py-3 tw-pl-4 tw-pr-6 tw-font-semibold tw-text-slate-900 dark:tw-text-white">
                                            {month.total} of {month.asked}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </Card.Container>
        </section>
    )
}
