import clsx from 'clsx'

type ColorIconProps = {
    iconColor: IconColor
    className?: string
}

type IconColor = 'cyan' | 'slate' | 'orange' | 'yellow' | string

export default function ColorIcon(props: ColorIconProps) {
    const { iconColor, className } = props
    return (
        <i
            className={`fa-circle ${clsx(
                'tw-text-base',
                {
                    'tw-text-cyan-500 fa-fw tw-pr-1': iconColor === 'cyan',
                    'tw-text-slate-800 dark:tw-text-slate-200 fa-fw tw-pr-1': iconColor === 'slate',
                    'tw-text-orange-500 fa-fw tw-pr-1': iconColor === 'orange',
                    'tw-text-amber-300 fa-fw tw-pr-1': iconColor === 'yellow',
                },
                className
            )}`}
        />
    )
}
