import { extractPageLabel } from '../../../helpers/extractPageLabel'
import Color from '../Color'
import { getPhrasesLabel } from '../helpers/getPhrasesLabel'
import type { SearchKeywordByRankSegmentEntity } from '../types'
import Content from './components/Content'
import { useFeatures } from '@/stores/features'
import SearchVolumeValue from '@/components/KeywordRankings/components/Table/components/SearchVolumeValue/SearchVolumeValue'

type SegmentItemProps = {
    segment: SearchKeywordByRankSegmentEntity
}

export default function SegmentItem(props: SegmentItemProps) {
    const { segment } = props
    const features = useFeatures()

    return (
        <div className="tw-flex tw-gap-3">
            <Color value={segment.color} />

            <div className="tw-flex-1">
                <p className="tw-text-slate-800 dark:tw-text-slate-200 tw-text-base tw-font-bold tw-leading-none tw-mb-1.5">
                    {getPhrasesLabel(segment.phrasesCount)}
                </p>

                {features.enableBrightlocalMsvRequestFE && <Content title="Search Vol" value={<SearchVolumeValue value={segment.searchVolume} short />} />}

                <Content title="Rank" value={segment.rank} />
                <Content title="Page" value={extractPageLabel(segment.page)} />
            </div>
        </div>
    )
}
