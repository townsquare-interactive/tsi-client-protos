import Tooltip, { type TooltipLabelEntity } from './components/Tooltip'
import { getOutsideCoords, type Coords } from './helpers/getOutsideCoords'
import { type DoughnutChartSegment } from './types'
import * as d3 from 'd3'
import type { CenterTextProps } from './components/CenterText'
import CenterText from './components/CenterText'

type PieArcDatum = d3.PieArcDatum<number>

type ChartProps<T> = {
    segments: T[]
    size?: number
    segmentCornerRadius?: number
    datasetValueKey: string
    activeSegmentIndex: number
    tooltip: {
        enabled?: boolean
        labels: TooltipLabelEntity[]
    }
    centerText: Pick<CenterTextProps, 'title' | 'description' | 'className'>
}

const THICKNESS = 10

export default function DoughnutChart<T extends DoughnutChartSegment>(props: ChartProps<T>) {
    const { segments, datasetValueKey, centerText, activeSegmentIndex, tooltip, segmentCornerRadius } = props

    const size = props.size ?? 300
    const halfSize = size / 2
    const radius = size / 2
    const centerCircleSize = size * 0.4
    const hasActiveSegmentIndex = activeSegmentIndex !== -1

    const colors = segments.map((entity) => entity.color)
    const values = segments.map((entity) => entity[datasetValueKey])

    const color = d3.scaleOrdinal<string>().range(colors)
    const pie = d3.pie().sort(null)
    const data = pie(values) as PieArcDatum[]

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const arc = d3.arc() as unknown as d3.Arc<any, PieArcDatum>

    const arcs = arc
        .innerRadius(0)
        .cornerRadius(segmentCornerRadius ?? 8)
        .outerRadius((d) => {
            if (hasActiveSegmentIndex) {
                // Use the maximum available radius for the active segment
                if (activeSegmentIndex === d.index) {
                    return radius
                }

                // Use a reduced radius for other segments
                return radius - THICKNESS * 2
            }

            /**
             * Use different radius for each segment
             *
             * The first segment will have the maximum available radius
             * The last segment will have a minimum radius
             */
            return radius - THICKNESS * d.index
        })

    let tooltipCoords: Coords | null = null

    if (tooltip.enabled && hasActiveSegmentIndex) {
        const entity = data[activeSegmentIndex]
        tooltipCoords = getOutsideCoords(entity.startAngle, entity.endAngle, radius)
    }

    return (
        <div className="tw-relative">
            <svg width={size} height={size}>
                <g transform={`translate(${halfSize}, ${halfSize})`}>
                    {data.map((d, i) => {
                        // eslint-disable-next-line react/no-array-index-key
                        return <path key={`chart-part-${i}`} d={arcs(d)!} fill={color(`${d.index}`)} className="tw-transition-all" />
                    })}
                </g>
            </svg>

            <CenterText title={centerText.title} description={centerText.description} size={centerCircleSize} className={centerText.className} />

            {tooltipCoords && (
                <Tooltip
                    segment={segments[activeSegmentIndex!]}
                    segmentIndex={activeSegmentIndex!}
                    labels={tooltip.labels}
                    coords={tooltipCoords}
                    viewBoxSize={halfSize}
                />
            )}
        </div>
    )
}
