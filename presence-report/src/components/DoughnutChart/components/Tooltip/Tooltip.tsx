import './Tooltip.style.css'

/* eslint-disable react/no-array-index-key */
import clsx from 'clsx'
import type { DoughnutChartSegment } from '../../types'

// Fallback to CSS value
const CARET_SIZE = 5
const CARET_OFFSET = 10

export type TooltipLabelEntity = {
    label: string
    key: string
    formatter?: (value: string | number, segment: DoughnutChartSegment, segmentIndex: number) => string | number
}

export type TooltipProps = {
    viewBoxSize: number
    segment: DoughnutChartSegment
    segmentIndex: number
    labels: TooltipLabelEntity[]
    coords: {
        x: number
        y: number
    }
}

export default function Tooltip(props: TooltipProps) {
    const { viewBoxSize, coords, segment, segmentIndex, labels } = props

    const isLeft = coords.x <= 0
    const xOffset = isLeft ? '-100%' : '0%'
    const caret = CARET_SIZE + CARET_OFFSET
    const caretSize = isLeft ? caret * -1 : caret

    const x = `calc(${xOffset} + ${caretSize}px + ${viewBoxSize}px)`
    const y = `calc(-50% + ${viewBoxSize}px`

    return (
        <div
            className={clsx('tooltip', isLeft ? 'tooltip-left' : 'tooltip-right')}
            style={{
                position: 'absolute',
                left: coords.x,
                top: coords.y,
                transform: `translate(${x}, ${y})`,
            }}
        >
            {labels.map((label, index) => {
                let value = segment[label.key] as string | number

                if (typeof label.formatter === 'function') {
                    value = label.formatter(value, segment, segmentIndex)
                }

                return (
                    <div key={`tooltip-row-${index}`} className="row">
                        <p>{label.label}</p>
                        <p>{value}</p>
                    </div>
                )
            })}
        </div>
    )
}
