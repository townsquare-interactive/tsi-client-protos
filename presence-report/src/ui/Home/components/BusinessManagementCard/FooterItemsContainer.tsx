import type { PropsWithChildren } from 'react'

interface FooterItemsContainerProps {
    title: string
}

export default function FooterItemsContainer(props: PropsWithChildren<FooterItemsContainerProps>) {
    const { title, children, ...rest } = props

    return (
        <div {...rest} className="tw-px-6 tw-py-6 md:tw-py-4 tw-flex tw-flex-col">
            <p className="tw-font-semibold tw-text-base tw-text-slate-600 dark:tw-text-slate-300 tw-mb-4">{title}</p>

            <div className="tw-flex tw-flex-col xl:tw-flex-row tw-gap-y-3 xl:tw-gap-y-0 tw-gap-x-6">{children}</div>
        </div>
    )
}
