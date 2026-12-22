import Cell from './Cell'
import type { SearchKeywordByRankSegmentEntity } from '../types'
import Head from './Head'
import Color from '../Color'
import { extractPageLabel } from '../../../helpers/extractPageLabel'
import { getPhrasesLabel } from '../helpers/getPhrasesLabel'
import { useFeatures } from '@/stores/features'
import SearchVolumeValue from '@/components/KeywordRankings/components/Table/components/SearchVolumeValue/SearchVolumeValue'

type SegmentsDesktopProps = {
    segments: SearchKeywordByRankSegmentEntity[]
    setActiveSegmentIndex: (index: number) => void
}

const COLOR_COLUMN_SIZE = 45
const PAGE_COLUMN_SIZE = 150

export default function SegmentsDesktop(props: SegmentsDesktopProps) {
    const { segments, setActiveSegmentIndex } = props
    const features = useFeatures()

    return (
        <div className="tw-w-full tw-text-center tw-text-slate-600 dark:tw-text-slate-300 tw-text-sm tw-font-semibold">
            <div className="tw-bg-slate-100 tw-border-b tw-border-slate-200 dark:tw-border-slate-800 dark:tw-bg-slate-800/50 tw-flex">
                <Head className="!tw-px-0" style={{ width: COLOR_COLUMN_SIZE }} />
                <Head className="tw-text-left tw-flex-1">Phrase Count</Head>
                {features.enableBrightlocalMsvRequestFE && <Head style={{ width: PAGE_COLUMN_SIZE }}>Search Vol</Head>}
                <Head style={{ width: PAGE_COLUMN_SIZE }}>Page</Head>
            </div>

            <div className="tw-divide-y tw-divide-slate-50 dark:tw-divide-slate-950">
                {segments.map((entity, index) => (
                    <div
                        // eslint-disable-next-line react/no-array-index-key
                        key={`phrase-entity-${index}`}
                        className="tw-flex tw-cursor-pointer hover:tw-bg-cyan-50 hover:dark:tw-bg-slate-950"
                        onMouseEnter={() => setActiveSegmentIndex(index)}
                        onMouseLeave={() => setActiveSegmentIndex(-1)}
                    >
                        <Cell className="!tw-px-0 tw-flex tw-justify-end" style={{ width: COLOR_COLUMN_SIZE }}>
                            <Color value={entity.color} />
                        </Cell>

                        <Cell className="tw-text-slate-800 dark:tw-text-slate-200 tw-text-left tw-flex-1">{getPhrasesLabel(entity.phrasesCount)}</Cell>

                        {features.enableBrightlocalMsvRequestFE && (
                            <Cell style={{ width: PAGE_COLUMN_SIZE }}>
                                <SearchVolumeValue value={entity.searchVolume} />
                            </Cell>
                        )}

                        <Cell style={{ width: PAGE_COLUMN_SIZE }}>{extractPageLabel(entity.page)}</Cell>
                    </div>
                ))}
            </div>
        </div>
    )
}
