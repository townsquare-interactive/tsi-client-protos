import clsx from 'clsx'
import type { ComponentPropsWithoutRef } from 'react'

export default function CardFooter(props: ComponentPropsWithoutRef<'div'>) {
    const { className, ...rest } = props

    return (
        <div
            className={clsx(
                'tw-bg-slate-50 dark:tw-bg-slate-950 tw-border-t tw-border-slate-200 dark:tw-border-slate-800 tw-py-4 tw-px-6 tw-rounded-bl-lg tw-rounded-br-lg',
                className
            )}
            {...rest}
        />
    )
}
