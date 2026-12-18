import clsx from 'clsx'
import type { ComponentProps } from 'react'

export default function SectionTitle(props: ComponentProps<'h1'>) {
    const { className, children, ...rest } = props

    return (
        <h1 {...rest} className={clsx('tw-mb-3 tw-text-xl dark:tw-text-slate-300', className)}>
            {children}
        </h1>
    )
}
