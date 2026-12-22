import type { ReactNode } from 'react'

type ContentProps = {
    title: string
    value: string | ReactNode
}

export default function Content(props: ContentProps) {
    const { title, value } = props

    return (
        <div className="tw-flex tw-justify-between tw-gap-3 tw-text-sm tw-font-normal tw-text-slate-600 dark:tw-text-slate-300">
            <p>{title}</p>
            <p>{value}</p>
        </div>
    )
}
