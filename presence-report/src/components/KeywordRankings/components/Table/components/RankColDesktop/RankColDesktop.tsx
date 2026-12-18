import type { KeywordRank } from '@/components/KeywordRankings/types'
import normalizeRankValue from '@/helpers/normalizeRankValue'
import clsx from 'clsx'

type RankColDesktopProps = {
    data: KeywordRank
}

export default function RankColDesktop(props: RankColDesktopProps) {
    const { data } = props
    const page = normalizeRankValue(data.page)
    const rank = normalizeRankValue(data.rank)

    return (
        <div className="tw-flex tw-justify-between tw-h-5">
            <div className="lg:tw-basis-[85px] tw-flex-grow-0 tw-flex-shrink-0 tw-flex tw-items-center tw-justify-center tw-text-2xs tw-text-nowrap tw-flex-1 tw-uppercase tw-border tw-border-slate-200 dark:tw-border-slate-800 group-hover:tw-border-cyan-100 group-hover:dark:tw-border-cyan-900 tw-rounded-sm tw-px-1">
                {rank === null ? 'No Rank' : `Page ${page}`}
            </div>

            <p
                className={clsx('tw-px-2 tw-min-w-9 tw-rounded-sm tw-text-sm tw-text-white', {
                    'tw-bg-slate-300 dark:tw-bg-slate-700': rank === null,
                    'tw-bg-cyan-500': rank !== null,
                })}
            >
                {rank === null ? '–' : `#${rank}`}
            </p>
        </div>
    )
}
