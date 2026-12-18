import clsx from 'clsx'
import type { ComponentProps } from 'react'

export default function SectionSubtitle(props: ComponentProps<'h3'>) {
    const { className, children, ...rest } = props

    return (
        <h3 {...rest} className={clsx('tw-mb-3 tw-text-lg dark:tw-text-slate-300', className)}>
            {children}
        </h3>
    )
}
