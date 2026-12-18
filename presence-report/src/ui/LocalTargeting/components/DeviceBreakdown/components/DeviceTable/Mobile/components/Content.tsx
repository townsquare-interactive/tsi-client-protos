type ContentProps = {
    title: string
    value: number | string
}

export default function Content(props: ContentProps) {
    const { title, value } = props

    return (
        <div className="tw-flex tw-justify-between tw-gap-3 tw-text-sm tw-font-normal tw-text-slate-600 dark:tw-text-slate-400 tw-pb-1">
            <p>{title}</p>
            <p>{value}</p>
        </div>
    )
}
