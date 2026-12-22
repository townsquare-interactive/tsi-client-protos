import type { ComponentProps } from 'react'
import clsx from 'clsx'
import normalizePercent from '@/helpers/normalizers/normalizePercent'
import normalizeToCompactNumber from '@/helpers/normalizers/normalizeToCompactNumber'
import { useFeatures } from '@/stores/features'
import isSearchVolumeAvailable from '@/helpers/isSearchVolumeAvailable'

export type KeywordAnalyticsMainStatsVariant = 'yellow' | 'cyan'

export type KeywordAnalyticsMainStatsData = {
    value: {
        current: number | unknown
        total: number | unknown
    }
    phrasesPercentage: number
    searchVol: number | null
}

export type KeywordAnalyticsMainStatsProps = ComponentProps<'div'> &
    KeywordAnalyticsMainStatsData & {
        variant?: KeywordAnalyticsMainStatsVariant
    }

export default function KeywordAnalyticsMainStats(props: KeywordAnalyticsMainStatsProps) {
    const { value, phrasesPercentage, searchVol, variant = 'yellow', ...rest } = props
    const classNames = classNamesByVariant[variant]
    const features = useFeatures()

    return (
        <div
            {...rest}
            className={clsx(
                'tw-flex tw-flex-col tw-px-8 tw-py-6 tw-text-lg tw-text-slate-900 tw-font-semibold xl:tw-justify-between',
                classNames.container,
                rest.className
            )}
        >
            <div className="tw-flex tw-justify-between tw-items-start tw-basis-8 tw-mb-9 md:tw-mb-8 xl:tw-mb-0">
                {/* Prototype: the cyan card is dark in dark mode, so its label takes the same teal as the other cards' */}
                <p className={clsx(variant === 'cyan' && classNames.text)}>Total Rankings</p>

                {/* INFO: Will be used in the future */}
                {/* <Indicator
                    type="up"
                    className="tw-w-8 tw-h-8 tw-bg-white dark:tw-bg-slate-900"
                    iconClassName="tw-w-3 tw-h-6 tw-text-slate-900 dark:tw-text-white"
                /> */}
            </div>

            <div>
                <p className={clsx('tw-text-3xl md:tw-text-4xl tw-font-normal', classNames.text)}>
                    <span className="tw-text-6xl md:tw-text-7xl tw-font-bold">{normalizeToCompactNumber(value.current)}</span> /{' '}
                    {normalizeToCompactNumber(value.total)}
                </p>

                <div className={clsx('tw-flex tw-justify-between tw-text-sm md:tw-text-lg', classNames.extraText)}>
                    <p>{normalizePercent(phrasesPercentage / 100)} of Phrases</p>

                    {features.enableBrightlocalMsvRequestFE && (
                        <p>{isSearchVolumeAvailable(searchVol) ? `Search Vol ${normalizeToCompactNumber(searchVol)}` : `N/A Search Vol`}</p>
                    )}
                </div>
            </div>
        </div>
    )
}

const classNamesByVariant: Record<
    KeywordAnalyticsMainStatsVariant,
    {
        container: string
        text: string
        extraText: string
    }
> = {
    yellow: {
        container: 'tw-bg-orange-500',
        text: 'tw-text-slate-900',
        extraText: 'tw-text-orange-900',
    },
    cyan: {
        container: 'tw-bg-white dark:tw-bg-slate-900',
        text: 'tw-text-cyan-400',
        extraText: 'tw-text-slate-600 dark:tw-text-slate-300',
    },
}
