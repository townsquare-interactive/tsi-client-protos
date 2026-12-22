import clsx from 'clsx'
import Indicator, { type IndicatorProps } from '@/components/Indicator'
import getAriaLabel from '@/helpers/getAriaLabel'

export interface StatsIndicatorProps extends Omit<IndicatorProps, 'className'> {
    value: string
    className?: string
    indicatorClassName?: string
    ariaEntityLabel?: string
}

export default function StatsIndicator(props: StatsIndicatorProps) {
    const { value, className, indicatorClassName, ...rest } = props
    const ariaLabel = getAriaLabel(rest.ariaEntityLabel, value)

    return (
        <div
            className={clsx(
                'tw-rounded-inner tw-bg-slate-50 dark:tw-bg-slate-950 tw-p-4 tw-pb-6 tw-flex tw-justify-between xl:tw-justify-start tw-gap-x-3 tw-border tw-border-slate-200 dark:tw-border-slate-800',
                className
            )}
        >
            <p className="tw-text-5xl tw-text-cyan-400 tw-font-bold" aria-label={ariaLabel}>
                {value}
            </p>

            <Indicator className={indicatorClassName} {...rest} />
        </div>
    )
}
