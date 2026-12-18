import normalizeNumber from '@/helpers/normalizers/normalizeNumber'
import ChangeBadge from '@/components/ChangeBadge'
import type { IndicatorType } from '@/components/Indicator'

type FooterItemPlaces = {
    value: number
    change: IndicatorType
}

export type FooterItemProps = {
    title: string
    description: string
    searchesCount?: number
    places?: FooterItemPlaces
}

export default function FooterItem(props: FooterItemProps) {
    const { title, description, searchesCount, places } = props

    return (
        <div className="tw-flex tw-flex-1 tw-py-4 tw-px-7 lg:tw-px-8 tw-items-center tw-justify-between">
            <div className="tw-flex tw-flex-col tw-gap-1.5 tw-font-semibold tw-text-wrap">
                <p className="tw-text-xs lg:tw-text-base tw-text-slate-600 dark:tw-text-slate-400">{title}</p>
                <p className="tw-text-xs lg:tw-text-lg tw-text-slate-800 dark:tw-text-slate-200">{description}</p>
            </div>

            <div className="tw-flex tw-gap-3 tw-items-center">
                {typeof searchesCount === 'number' && (
                    <div className="tw-space-y-1 tw-text-center tw-text-slate-800 dark:tw-text-slate-200">
                        <div className="tw-w-6 tw-h-6">
                            <i className="fa-solid fa-magnifying-glass" />
                        </div>

                        <p className="tw-text-lg tw-font-bold tw-leading-none">{normalizeNumber(searchesCount)}</p>
                    </div>
                )}

                {places && <ChangeBadge type={places.change} value={places.value} size="large" vertical />}
            </div>
        </div>
    )
}
