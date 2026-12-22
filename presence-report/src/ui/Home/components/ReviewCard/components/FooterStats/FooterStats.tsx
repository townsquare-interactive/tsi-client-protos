interface FooterStatsProps {
    label: string
    value: string
}

export default function FooterStats(props: FooterStatsProps) {
    const { label, value } = props

    return (
        <div className="tw-flex tw-flex-1 tw-flex-row tw-justify-between tw-items-center tw-gap-4 tw-text-slate-600 dark:tw-text-slate-300">
            <p className="tw-text-base tw-font-semibold">{label}</p>

            <div className="tw-border tw-border-slate-200 dark:tw-border-slate-800 tw-text-center tw-rounded-inner tw-py-3 tw-px-6">
                <p className="tw-text-2xl tw-font-bold">{value}</p>
            </div>
        </div>
    )
}
