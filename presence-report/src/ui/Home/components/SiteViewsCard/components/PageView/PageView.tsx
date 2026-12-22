import type { ComponentProps } from 'react'

export interface PageViewProps extends ComponentProps<'div'> {
    label: string
}

export default function PageView(props: PageViewProps) {
    const { label, ...rest } = props

    return (
        <div
            className="tw-flex tw-flex-1 tw-bg-white dark:tw-bg-slate-900 tw-px-3 tw-py-5 tw-rounded-inner tw-border tw-border-slate-200 dark:tw-border-slate-800 tw-justify-center tw-items-center"
            {...rest}
        >
            <p className="tw-text-3xl tw-text-cyan-400 tw-font-bold">{label}</p>
        </div>
    )
}
