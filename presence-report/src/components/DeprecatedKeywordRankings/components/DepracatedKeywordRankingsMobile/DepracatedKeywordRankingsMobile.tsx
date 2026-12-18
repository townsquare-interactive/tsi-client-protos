import Keyword from '../DeprecatedKeywordRankingsKeyword'
import { useMemo } from 'react'
import includesString from '@/helpers/includesString'
import DeprecatedKeywordRankingsNoResults from '../DeprecatedKeywordRankingsNoResults'
import DepracatedKeywordRankingsItem from './DepracatedKeywordRankingsItem'
import type { DeprecatedKeywordRanking } from '../../types'

type DepracatedKeywordRankingsMobileProps = {
    searchQuery: string
    data: DeprecatedKeywordRanking[]
}

export default function DepracatedKeywordRankingsMobile(props: DepracatedKeywordRankingsMobileProps) {
    const { searchQuery, data } = props

    const filteredEntities = useMemo(() => {
        if (searchQuery.length === 0) {
            return data
        }

        return data.filter((entity) => {
            return includesString(searchQuery, entity.keyword)
        })
    }, [searchQuery, data])

    if (filteredEntities.length === 0) {
        return <DeprecatedKeywordRankingsNoResults />
    }

    return (
        <div className="tw-divide-y tw-divide-slate-50 dark:tw-divide-slate-950">
            {filteredEntities.map((entity) => {
                // TODO: Use id for key
                return (
                    <div key={entity.keyword} className="tw-px-3 tw-py-2.5 tw-group hover:tw-bg-cyan-50 dark:tw-bg-slate-900 dark:hover:tw-bg-slate-950">
                        <Keyword title={entity.keyword} />

                        <div className="tw-mt-3 tw-flex tw-gap-1.5">
                            <DepracatedKeywordRankingsItem
                                title="Previous Search Rank"
                                rank={entity.prevRank.rank}
                                page={entity.prevRank.page}
                                variant="primary"
                            />
                            <DepracatedKeywordRankingsItem
                                title="Current Search Rank"
                                rank={entity.prevRank.rank}
                                page={entity.prevRank.page}
                                variant="secondary"
                            />
                        </div>
                    </div>
                )
            })}
        </div>
    )
}
