import clsx from 'clsx'

type ContentProps = {
    title: string
    value: number | string
    hasIcon?: boolean
    iconColor?: IconColor
}

type IconColor = 'cyan' | 'slate' | 'orange'

export default function Content(props: ContentProps) {
    const { title, value, hasIcon, iconColor } = props

    return (
        <div className="tw-flex tw-justify-between tw-gap-3 tw-text-sm tw-font-normal tw-text-slate-600 dark:tw-text-slate-100 tw-pb-1">
            <p className="tw-flex tw-items-center tw-gap-2">
                {hasIcon && (
                    <div
                        className={clsx('tw-size-2 tw-rounded-full tw-pr-1', {
                            'tw-bg-cyan-500': iconColor === 'cyan',
                            'tw-bg-slate-800 dark:tw-text-slate-200': iconColor === 'slate',
                            'tw-bg-orange-500': iconColor === 'orange',
                        })}
                    />
                )}
                {title}
            </p>
            <p>{value}</p>
        </div>
    )
}
