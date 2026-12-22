import normalizeRankValue from '@/helpers/normalizeRankValue'
import type { PageRankValue } from '@/types/api'
import clsx from 'clsx'

type RankColMobileProps = {
    title: string
    rank: PageRankValue
    page: PageRankValue
}

const RankColMobile = (props: RankColMobileProps) => {
    const { title } = props
    const rank = normalizeRankValue(props.rank)
    const page = normalizeRankValue(props.page)

    return (
        <div className="tw-bg-slate-50 dark:tw-bg-slate-950 tw-p-2 tw-flex tw-justify-between tw-items-center tw-text-slate-600 dark:tw-text-slate-300 tw-font-semibold tw-rounded-sm">
            <p className="tw-text-3xs tw-font-normal">{title}</p>

            <div className="tw-flex tw-h-4 tw-gap-x-1 tw-text-3xs">
                <div className="tw-min-w-[42px] tw-flex tw-items-center tw-justify-center tw-border tw-border-slate-200 group-hover:tw-border-cyan-100 dark:tw-border-slate-800 group-hover:dark:tw-border-slate-800 tw-rounded-sm tw-px-1.5 tw-uppercase">
                    {rank === null ? 'No Rank' : `Page ${page}`}
                </div>

                <p
                    className={clsx('tw-min-w-6 tw-flex tw-items-center tw-justify-center tw-rounded-sm tw-px-2', {
                        'tw-text-white tw-bg-slate-300 dark:tw-bg-slate-700': rank === null,
                        'tw-bg-cyan-500 tw-text-white': rank !== null,
                    })}
                >
                    {rank === null ? '–' : `#${rank}`}
                </p>
            </div>
        </div>
    )
}

export default RankColMobile
