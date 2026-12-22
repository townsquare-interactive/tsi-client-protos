import clsx from 'clsx'
import type { ComponentProps } from 'react'

export interface DetailsProps extends ComponentProps<'div'> {
    label: string
    value: string
    icon: string
    iconClassName?: string
}

export default function Details(props: DetailsProps) {
    const { label, value, icon, iconClassName, className, ...rest } = props

    return (
        <div
            {...rest}
            className={clsx(
                'tw-flex tw-flex-grow tw-items-center tw-p-2 tw-border tw-rounded-inner tw-border-slate-200 dark:tw-border-slate-800 tw-space-x-2 tw-text-slate-600 dark:tw-text-slate-300',
                className
            )}
        >
            <div className="tw-w-6 tw-h-6 tw-flex tw-items-center tw-justify-center">
                <i data-testid="details-icon" className={clsx('fa-solid tw-w-5 tw-h-6', icon, iconClassName)}></i>
            </div>

            <div className="tw-flex tw-flex-1 tw-flex-row tw-justify-between tw-items-center tw-space-x-2">
                <p className="tw-text-base xl:tw-text-lg tw-font-semibold">{label}</p>
                <p className="tw-text-base xl:tw-text-lg tw-font-bold tw-text-slate-800 dark:tw-text-slate-200">{value}</p>
            </div>
        </div>
    )
}
