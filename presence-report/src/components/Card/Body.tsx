import clsx from 'clsx'
import type { ComponentPropsWithRef } from 'react'

interface CardBodyProps extends ComponentPropsWithRef<'div'> {
    variant?: 'primary' | 'secondary'
}

export default function CardBody(props: CardBodyProps) {
    const { className, variant, ...rest } = props

    return (
        <div
            className={clsx('tw-p-8', className, {
                'tw-bg-slate-50 dark:tw-bg-slate-950': variant === 'secondary',
            })}
            {...rest}
        />
    )
}
