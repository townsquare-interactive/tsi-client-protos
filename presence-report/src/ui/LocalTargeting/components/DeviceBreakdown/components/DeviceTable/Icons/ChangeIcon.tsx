import type { IndicatorType } from '@/components/Indicator'
import clsx from 'clsx'

export type ChangeIconProps = {
    type: IndicatorType
    containerClassName?: string
    className?: string
}

export default function ChangeIcon(props: ChangeIconProps) {
    const { type, containerClassName, className } = props
    const classNames = getClassNamesByType[type]
    const icon = iconByType[type]

    return (
        <div className={containerClassName}>
            <i className={`fa-solid ${icon} ${clsx(`tw-rounded-full fa-fw tw-px-1 tw-py-1.5 tw-text-xs tw-font-bold tw-border ${className}`, classNames)}`}></i>
        </div>
    )
}

const getClassNamesByType: Record<IndicatorType, string> = {
    up: 'tw-bg-cyan-100 dark:tw-bg-cyan-200 tw-border-cyan-200 tw-text-cyan-900',
    down: 'tw-bg-rose-100 dark:tw-bg-rose-200 tw-border-rose-200 tw-text-rose-900',
    'no-change': 'tw-bg-slate-100 dark:tw-bg-slate-900 tw-border-slate-200 dark:tw-border-slate-800 tw-text-slate-900 dark:tw-text-white',
}

const iconByType: Record<IndicatorType, string> = {
    up: 'fa-solid fa-arrow-up', //faArrowUp,
    down: 'fa-solid fa-arrow-down', //faArrowDown,
    'no-change': 'fa-solid fa-dash', //faDash,
}
