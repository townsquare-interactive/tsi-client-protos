import { useGreater } from '@/hooks/useBreakpoint'
import DoughnutChart from '@/components/DoughnutChart'
import normalizeToCompactNumber from '@/helpers/normalizers/normalizeToCompactNumber'
import type { DeviceTypes } from '../DeviceTable/types'
import normalizePercentDecimal from '@/ui/LocalTargeting/helpers/normalizePercentDecimal'
import { useIsDarkMode } from '@/hooks/useIsDarkMode'
import getCTR from '@/helpers/getCTR'
import { MAX_SEGMENTS_COUNT } from '../../constants'

type DeviceChartProps = {
    segments: DeviceTypes[]
    activeTooltipIndex: number
}

type Segment = Omit<DeviceTypes, 'color'> & {
    color: string
}

export default function DeviceChart(props: DeviceChartProps) {
    const { segments, activeTooltipIndex } = props
    const isTabletOrMobile = useGreater('md')
    const isDarkMode = useIsDarkMode()

    const totalImpressions = segments.reduce((acc, entity) => {
        return acc + entity.impressions
    }, 0)

    const preparedSegments: Segment[] = []

    segments.forEach((segment, index) => {
        if (index >= MAX_SEGMENTS_COUNT) {
            const lastSegment = preparedSegments[preparedSegments.length - 1]

            lastSegment.impressions += segment.impressions
            lastSegment.clicks += segment.clicks
            lastSegment.ctr = getCTR(lastSegment.clicks, lastSegment.impressions)
        } else {
            preparedSegments.push({
                ...segment,
                color: isDarkMode ? segment.color.dark : segment.color.light,
            })
        }
    })

    return (
        <DoughnutChart
            activeSegmentIndex={activeTooltipIndex}
            datasetValueKey="impressions"
            segments={preparedSegments}
            tooltip={{
                enabled: isTabletOrMobile,
                labels: [
                    {
                        label: 'Device',
                        key: 'deviceType',
                        formatter: (value, _segment, segmentIndex) => {
                            if (segmentIndex === MAX_SEGMENTS_COUNT - 1) {
                                return 'Other Devices'
                            }

                            return value
                        },
                    },
                    { label: 'IMP', key: 'impressions', formatter: (value) => normalizeToCompactNumber(value as number) },
                    { label: 'CLKS', key: 'clicks' },
                    { label: 'CTR', key: 'ctr', formatter: (value) => normalizePercentDecimal(value as number) },
                ],
            }}
            centerText={{
                title: `${normalizeToCompactNumber(totalImpressions)}`,
                description: 'Impressions',
                className: 'dark:tw-bg-slate-950 dark:tw-text-slate-200',
            }}
        />
    )
}
