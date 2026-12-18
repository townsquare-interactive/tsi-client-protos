import clsx from 'clsx'

type IconColor = 'cyan' | 'slate' | 'orange'

export type TableHeaderProps = {
    header: string
    hasIcon?: boolean
    iconColor?: IconColor
    className?: string
}

export default function TableHeader(props: TableHeaderProps) {
    const { header, hasIcon, iconColor, className } = props
    return (
        <p className={`tw-text-xs md:tw-text-sm tw-tracking-wider tw-font-semibold tw-text-base-600 dark:tw-text-base-400 ${className}`}>
            {hasIcon && (
                <i
                    className={`fa-circle ${clsx('fa-fw tw-pr-1', {
                        'fa-solid fa-circle tw-text-cyan-500': iconColor === 'cyan',
                        'fa-solid fa-circle tw-text-slate-800 dark:tw-text-slate-200': iconColor === 'slate',
                        'fa-solid fa-circle tw-text-orange-500': iconColor === 'orange',
                    })}`}
                ></i>
            )}
            {header}
        </p>
    )
}
