import clsx from 'clsx'
import type { ComponentProps } from 'react'

export default function SectionContainer(props: ComponentProps<'div'> & { title: string }) {
    const { children, title, className, ...rest } = props

    return (
        <div {...rest}>
            <h2 className="tw-mb-3 tw-text-xl dark:tw-text-slate-300">{title}</h2>

            <div className={clsx('tw-flex tw-gap-3 tw-items-center', className)}>{children}</div>
        </div>
    )
}
