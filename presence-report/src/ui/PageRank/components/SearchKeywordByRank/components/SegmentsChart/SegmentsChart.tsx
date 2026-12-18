import { useGreater } from '@/hooks/useBreakpoint'
import DoughnutChart from '@/components/DoughnutChart'
import type { SearchKeywordByRankSegmentEntity } from '../Segments/types'
import { extractPageLabel } from '../../helpers/extractPageLabel'
import { useIsDarkMode } from '@/hooks/useIsDarkMode'
import normalizeToCompactNumber from '@/helpers/normalizers/normalizeToCompactNumber'
import type { TooltipLabelEntity } from '@/components/DoughnutChart/components/Tooltip'
import { useFeatures } from '@/stores/features'
import isSearchVolumeAvailable from '@/helpers/isSearchVolumeAvailable'

type segmentsChartProps = {
    segments: SearchKeywordByRankSegmentEntity[]
    activeSegmentIndex: number
}

export default function SegmentsChart(props: segmentsChartProps) {
    const { segments, activeSegmentIndex } = props
    const isTabletOrMobile = useGreater('md')
    const isDarkMode = useIsDarkMode()
    const features = useFeatures()

    const totalPhrases = segments.reduce((acc, entity) => {
        return acc + entity.phrasesCount
    }, 0)

    const preparedSegments = segments.map((segment) => {
        return {
            ...segment,
            color: isDarkMode ? segment.color.dark : segment.color.light,
        }
    })

    const labels: TooltipLabelEntity[] = [
        { label: 'PHRASES', key: 'phrasesCount' },
        {
            label: 'VOL',
            key: 'searchVolume',
            formatter: (value) => {
                if (isSearchVolumeAvailable(value as number | null)) {
                    return normalizeToCompactNumber(value as number)
                }

                return 'Not Available'
            },
        },
        {
            label: 'RANK',
            key: 'rank',
        },
        {
            label: 'PAGE',
            key: 'page',
            formatter: (value) => {
                return extractPageLabel(value as string)
            },
        },
    ]

    const filteredLabels: TooltipLabelEntity[] = labels.filter((label) => {
        if (!features.enableBrightlocalMsvRequestFE && label.key === 'searchVolume') {
            return false
        }

        return true
    })

    return (
        <DoughnutChart
            activeSegmentIndex={activeSegmentIndex}
            datasetValueKey="phrasesCount"
            segments={preparedSegments}
            tooltip={{
                enabled: isTabletOrMobile,
                labels: filteredLabels,
            }}
            centerText={{
                title: `${totalPhrases}`,
                description: 'Phrases',
                className: 'dark:tw-bg-slate-950 dark:tw-text-slate-200',
            }}
        />
    )
}
