import normalizeRankValue from '@/helpers/normalizeRankValue'
import type { PageRankValue } from '@/types/api'
import clsx from 'clsx'

type DepracatedKeywordRankingsItemProps = {
    title: string
    rank: PageRankValue
    page: PageRankValue
    variant: 'primary' | 'secondary'
}

const DepracatedKeywordRankingsItem = (props: DepracatedKeywordRankingsItemProps) => {
    const { title } = props
    const rank = normalizeRankValue(props.rank)
    const page = normalizeRankValue(props.page)

    return (
        <div className="tw-flex-1 tw-text-slate-600 dark:tw-text-slate-400 tw-font-semibold">
            <p className="tw-text-3xs tw-font-normal tw-mb-0.5">{title}</p>

            <div className="tw-flex tw-overflow-hidden tw-uppercase tw-h-6 tw-gap-x-1">
                <div className="tw-flex tw-flex-1 tw-items-center tw-justify-center tw-text-2xs tw-border tw-border-slate-100 group-hover:tw-border-cyan-100 dark:tw-border-slate-800 group-hover:dark:tw-border-slate-800  tw-rounded-sm">
                    {page === null ? 'No Rank' : `Page ${page}`}
                </div>

                <div
                    className={clsx('tw-min-w-9 tw-flex tw-items-center tw-justify-center tw-text-xs tw-rounded-sm tw-px-2', {
                        'tw-text-slate-300 dark:tw-text-slate-700': rank === null,
                        'tw-bg-cyan-400 tw-text-white dark:tw-text-slate-900': rank !== null,
                    })}
                >
                    {rank === null ? '–' : `#${rank}`}
                </div>
            </div>
        </div>
    )
}

export default DepracatedKeywordRankingsItem
