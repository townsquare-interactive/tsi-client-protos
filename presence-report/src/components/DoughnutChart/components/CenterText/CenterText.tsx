import clsx from 'clsx'

export type CenterTextProps = {
    title: string
    description: string
    size: number
    className?: string
}

export default function CenterText(props: CenterTextProps) {
    const { title, description, size, className } = props

    return (
        <div
            className={clsx(
                'tw-absolute tw-inset-0 tw-m-auto tw-rounded-full tw-bg-white tw-shadow-2xl tw-flex tw-items-center tw-justify-center tw-flex-col tw-z-10 tw-text-slate-800',
                className
            )}
            style={{
                width: size,
                height: size,
                borderRadius: size,
            }}
        >
            <p className="tw-text-xl tw-font-bold">{title}</p>
            <p className="tw-text-sm tw-font-semibold">{description}</p>
        </div>
    )
}
