import clsx from 'clsx'
import Arrow from '@/icons/Arrow'
import type { ComponentProps } from 'react'
import getAriaLabelByPattern from '@/helpers/getAriaLabelByPattern'

export type IndicatorType = 'up' | 'down' | 'no-change'

export interface IndicatorProps extends ComponentProps<'div'> {
    type: IndicatorType
    iconClassName?: string
    ariaEntityLabel?: string
}

export default function Indicator(props: IndicatorProps) {
    const { type, iconClassName, className, ...rest } = props

    /**
     * We decided not to display the indicator for MVP
     * See more info here: https://townsquare-interactive.atlassian.net/browse/TI-4478
     */
    return null

    if (type === 'no-change') {
        return null
    }

    const pattern = type === 'up' ? 'The {label} value has increased' : 'The {label} value has decreased'
    const ariaLabel = getAriaLabelByPattern(pattern, rest.ariaEntityLabel)

    // TODO: Use `Font Awesome`
    return (
        <div
            className={clsx('tw-w-6 tw-h-6 tw-rounded-full tw-bg-slate-200 dark:tw-bg-slate-800 tw-flex tw-items-center tw-justify-center', className)}
            aria-label={ariaLabel}
            {...rest}
        >
            <Arrow
                className={clsx('tw-text-slate-900 dark:tw-text-white', iconClassName, {
                    'tw-rotate-180': type === 'down',
                })}
            />
        </div>
    )
}
