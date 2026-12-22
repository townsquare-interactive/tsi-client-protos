import type { ComponentProps, ElementType } from 'react'
import clsx from 'clsx'

type TooltipButtonProps<T extends ElementType> = ComponentProps<ElementType> & {
    as?: T
    /** Prototype: smaller and slate-400, for sitting beside a title */
    compact?: boolean
}

export default function TooltipButton<T extends ElementType>(props: TooltipButtonProps<T>) {
    const { as: Component = 'button', compact = false, ...rest } = props

    return (
        <Component
            {...rest}
            aria-label={rest['aria-label'] ?? (compact ? 'Help' : undefined)}
            className={clsx(
                'tw-rounded-full',
                compact
                    ? // The invisible ::before keeps the click area comfortable at this size
                      "tw-relative tw-flex tw-h-5 tw-w-5 tw-items-center tw-justify-center tw-bg-slate-400 tw-text-[11px] tw-text-white hover:tw-bg-slate-500 before:tw-absolute before:-tw-inset-2 before:tw-content-['']"
                    : 'tw-w-8 tw-h-8 tw-text-slate-600 dark:tw-text-slate-900 tw-bg-white tw-shadow-sm',
                rest.className
            )}
        >
            <i className="fa-solid fa-question"></i>
        </Component>
    )
}
