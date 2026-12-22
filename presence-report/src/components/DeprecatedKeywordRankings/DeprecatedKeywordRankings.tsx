import Card from '@/components/Card'
import DepracatedKeywordRankingsDesktop from './components/DepracatedKeywordRankingsDesktop'
import { useState } from 'react'
import { useGreater } from '@/hooks/useBreakpoint'
import DepracatedKeywordRankingsMobile from './components/DepracatedKeywordRankingsMobile'
import type { DeprecatedKeywordRanking } from './types'

type DeprecatedKeywordRankingsProps = {
    data: DeprecatedKeywordRanking[]
}

export default function DeprecatedKeywordRankings(props: DeprecatedKeywordRankingsProps) {
    const { data } = props
    const [searchQuery, setSearchQuery] = useState('')
    const isTabletOrDesktop = useGreater('md')

    return (
        <Card.Container className="tw-overflow-hidden">
            <div className="tw-bg-slate-50 dark:tw-bg-slate-950 tw-py-3 tw-px-6 tw-flex tw-justify-center">
                <div className="tw-relative tw-max-w-[850px] tw-w-full tw-h-8">
                    <input
                        type="text"
                        placeholder="Search Keywords"
                        value={searchQuery}
                        className="tw-placeholder-slate-500 dark:tw-text-slate-300 tw-rounded tw-bg-transparent tw-text-sm tw-font-normal tw-ring-1 tw-ring-slate-200 dark:tw-ring-slate-800 focus:tw-ring-inset focus:tw-ring-cyan-600 focus:dark:tw-ring-cyan-400 tw-px-2.5 tw-w-full tw-h-full tw-outline-none"
                        onChange={(event) => setSearchQuery(event.target.value)}
                    />
                    <i className="fa-solid fa-magnifying-glass tw-absolute tw-right-3 tw-inset-y-0 tw-my-auto tw-h-3.5 tw-text-slate-900 dark:tw-text-white"></i>
                </div>
            </div>

            <Card.Body className="!tw-p-0 tw-border-t tw-border-slate-200 dark:tw-border-slate-800">
                {isTabletOrDesktop ? (
                    <DepracatedKeywordRankingsDesktop data={data} searchQuery={searchQuery} />
                ) : (
                    <DepracatedKeywordRankingsMobile data={data} searchQuery={searchQuery} />
                )}
            </Card.Body>
        </Card.Container>
    )
}
