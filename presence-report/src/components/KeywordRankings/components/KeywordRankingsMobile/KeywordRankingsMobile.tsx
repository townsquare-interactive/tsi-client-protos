import Keyword from '../Keyword'
import { useMemo } from 'react'
import includesString from './helpers/includesString'
import NoResults from '../NoResults'
import type { KeywordRanking } from '@/components/KeywordRankings/types'
import RankColMobile from './components/RankColMobile'
import KeywordAnalyticsChangeBadge from '../KeywordAnalyticsChangeBadge'
import { useFeatures } from '@/stores/features'
import Modal from '@/components/KeywordRankings/components/Modal'
import SearchVolumeValue from '../Table/components/SearchVolumeValue/SearchVolumeValue'

type KeywordRankingsMobileProps = {
    searchQuery: string
    data: KeywordRanking[]
}

export default function KeywordRankingsMobile(props: KeywordRankingsMobileProps) {
    const { searchQuery, data } = props
    const features = useFeatures()

    const filteredEntities = useMemo(() => {
        if (searchQuery.length === 0) {
            return data
        }

        return data.filter((entity) => {
            return includesString(searchQuery, entity.keyword)
        })
    }, [searchQuery, data])

    const serpScreenshotUrls = useMemo(() => {
        return data.map((item) => ({
            keyword: item.keyword,
            serpScreenshotUrl: item.serpScreenshotUrl,
        }))
    }, [data])

    if (filteredEntities.length === 0) {
        return <NoResults />
    }

    return (
        <div className="tw-divide-y tw-divide-slate-50 dark:tw-divide-slate-950">
            {filteredEntities.map((entity) => {
                // TODO: Use id for key
                return (
                    <div key={entity.keyword} className="tw-px-3 tw-py-3 tw-group hover:tw-bg-cyan-50 dark:tw-bg-slate-900 dark:hover:tw-bg-slate-950/50">
                        <div className="tw-flex tw-items-start tw-justify-between">
                            <Keyword title={entity.keyword} months={entity.months} serpScreenshotUrls={serpScreenshotUrls} />

                            <div className="tw-flex tw-gap-x-1.5 tw-flex-row tw-items-center">
                                {features.enableSERPResultsReporting && <Modal currentKeyword={entity.keyword} serpScreenshotUrls={serpScreenshotUrls} />}
                                {/* <ViewButton className="!tw-size-[18px]" iconClassName="!tw-size-3" onClick={() => {}} /> */}
                                <KeywordAnalyticsChangeBadge
                                    type={entity.change.type}
                                    value={entity.change.value}
                                    containerClassName="tw-min-w-[40px] tw-h-[18px]"
                                />
                            </div>
                        </div>

                        <div className="tw-mt-3 tw-text-slate-600 dark:tw-text-slate-400 tw-px-2 tw-py-1 tw-flex tw-items-center tw-justify-between">
                            <p className="tw-text-3xs">Map Rank</p>
                            <p className="tw-text-2xs tw-font-semibold">{entity.map ?? '-'}</p>
                        </div>

                        {features.enableBrightlocalMsvRequestFE && (
                            <div className="tw-mt-3 tw-text-slate-600 dark:tw-text-slate-400 tw-px-2 tw-py-1 tw-flex tw-items-center tw-justify-between">
                                <p className="tw-text-3xs">Search Volume</p>

                                <p className="tw-text-2xs tw-font-semibold">
                                    <SearchVolumeValue value={entity.searchVolume} short />
                                </p>
                            </div>
                        )}

                        <div className="tw-mt-1.5 tw-grid tw-grid-cols-2 tw-gap-1.5">
                            <RankColMobile title="Starting Rank" rank={entity.startingSearchRank.rank} page={entity.startingSearchRank.page} />
                            <RankColMobile title="Current Rank" rank={entity.currentRank.rank} page={entity.startingSearchRank.page} />
                        </div>
                    </div>
                )
            })}
        </div>
    )
}
