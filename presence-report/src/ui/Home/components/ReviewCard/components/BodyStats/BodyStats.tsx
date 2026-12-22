import type { ComponentPropsWithoutRef } from 'react'
import type { IndicatorType } from '@/components/Indicator'
import StatsIndicator from '@/ui/Home/components/StatsIndicator'
import clsx from 'clsx'

export interface BodyStatsProps extends ComponentPropsWithoutRef<'div'> {
    title: string
    description?: string
    indicator: {
        value: string
        changeType: IndicatorType
    }
}

export default function BodyStats(props: BodyStatsProps) {
    const { title, description, indicator, ...rest } = props
    const ariaEntityLabel = [title, description].filter(Boolean).join(' ')

    return (
        <div {...rest} className={clsx('tw-flex tw-flex-col xl:tw-flex-row xl:tw-justify-between xl:tw-items-center tw-gap-2', rest.className)}>
            <div className="tw-flex tw-flex-col tw-text-slate-600 dark:tw-text-slate-300 tw-text-base xl:tw-text-lg tw-font-semibold">
                <p className="tw-inline-block xl:tw-block">{title}</p>

                {description && <p className="tw-inline-block xl:tw-block">{description}</p>}
            </div>

            <StatsIndicator value={indicator.value} type={indicator.changeType} ariaEntityLabel={ariaEntityLabel} />
        </div>
    )
}
