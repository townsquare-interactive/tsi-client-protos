import type { DeprecatedKeywordRank } from '@/components/DeprecatedKeywordRankings/types'
import normalizeRankValue from '@/helpers/normalizeRankValue'
import clsx from 'clsx'

type DeprecatedKeywordRankingsDesktopItemProps = {
    data: DeprecatedKeywordRank
}

export default function DeprecatedKeywordRankingsDesktopItem(props: DeprecatedKeywordRankingsDesktopItemProps) {
    const { data } = props
    const page = normalizeRankValue(data.page)
    const rank = normalizeRankValue(data.rank)

    return (
        <div className="tw-flex tw-justify-between tw-h-5">
            <div className="tw-basis-[85px] tw-flex-grow-0 tw-flex-shrink-0 tw-flex tw-items-center tw-justify-center tw-text-2xs tw-flex-1 tw-uppercase tw-border tw-border-slate-200 dark:tw-border-slate-800 group-hover:tw-border-cyan-100 group-hover:dark:tw-border-slate-800 tw-rounded-sm tw-px-1">
                {page === null ? 'No Rank' : `Page ${page}`}
            </div>

            <p
                className={clsx('tw-px-2 tw-min-w-9 tw-rounded-sm tw-text-sm', {
                    'tw-text-slate-300 dark:tw-text-slate-700 group-hover:tw-text-cyan-300 group-hover:dark:tw-text-slate-700': rank === null,
                    'tw-bg-cyan-500 tw-text-white dark:tw-text-slate-900': rank !== null,
                })}
            >
                {rank === null ? '–' : `#${rank}`}
            </p>
        </div>
    )
}
