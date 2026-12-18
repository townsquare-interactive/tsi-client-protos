import type { IndicatorType } from '@/components/Indicator'
import clsx from 'clsx'

type Size = 'large' | 'medium'

export type ChangeBadgeProps = {
    type: IndicatorType
    value: number
    containerClassName?: string
    labelClassName?: string
    vertical?: boolean
    size?: Size
}

export default function ChangeBadge(props: ChangeBadgeProps) {
    const { type, value, containerClassName, labelClassName, vertical, size = 'medium' } = props
    const classNames = getClassNamesByType[type]
    const icon = iconByType[type]
    const sizeClassNames = classNamesBySize[size]

    return (
        <div
            className={clsx(
                'tw-rounded-[100px] tw-flex tw-gap-0.5 tw-items-center tw-justify-center tw-px-1.5 tw-font-bold tw-border',
                vertical ? 'tw-flex-col tw-py-1.5 tw-min-w-9 tw-h-14' : 'tw-min-w-14 tw-w-fit tw-h-5',
                classNames,
                containerClassName
            )}
        >
            <i data-testid={icon.testId} className={clsx(icon.className, sizeClassNames.icon, 'tw-leading-none tw-text-center')} />

            {type !== 'no-change' && (
                <div
                    className={clsx(
                        'tw-flex tw-flex-1 tw-leading-none',
                        vertical ? 'tw-items-center' : 'tw-justify-center',
                        sizeClassNames.text,
                        labelClassName
                    )}
                >
                    {value}
                </div>
            )}
        </div>
    )
}

const classNamesBySize: Record<
    Size,
    {
        icon: string
        text: string
    }
> = {
    large: {
        icon: 'tw-w-4 tw-h-4',
        text: 'tw-text-lg',
    },
    medium: {
        icon: 'tw-w-3 tw-h-3',
        text: 'tw-text-sm',
    },
}

const getClassNamesByType: Record<IndicatorType, string> = {
    up: 'tw-bg-cyan-100 dark:tw-bg-cyan-200 tw-border-cyan-200 tw-text-cyan-900',
    down: 'tw-bg-rose-100 dark:tw-bg-rose-200 tw-border-rose-200 tw-text-rose-900',
    'no-change': 'tw-bg-slate-100 dark:tw-bg-slate-900 tw-border-slate-200 dark:tw-border-slate-800 tw-text-slate-900 dark:tw-text-white',
}

const iconByType: Record<
    IndicatorType,
    {
        className: string
        testId: string
    }
> = {
    up: {
        className: 'fa-solid fa-arrow-up',
        testId: 'badge-icon-up',
    },
    down: {
        className: 'fa-solid fa-arrow-down',
        testId: 'badge-icon-down',
    },
    'no-change': {
        className: 'fa-solid fa-dash',
        testId: 'badge-icon-no',
    },
}
