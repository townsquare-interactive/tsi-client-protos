import type { ComponentProps, ElementType } from 'react'
import clsx from 'clsx'

type TooltipButtonProps<T extends ElementType> = ComponentProps<ElementType> & {
    as?: T
    /** Prototype: for the stuck section header, which is dark in light mode too */
    onDark?: boolean
}

export default function TooltipButton<T extends ElementType>(props: TooltipButtonProps<T>) {
    const { as: Component = 'button', onDark = false, ...rest } = props

    return (
        <Component
            {...rest}
            aria-label={rest['aria-label'] ?? 'Help'}
            className={clsx(
                // The invisible ::before keeps the click area comfortable at this size
                "tw-relative tw-flex tw-h-5 tw-w-5 tw-items-center tw-justify-center tw-rounded-full tw-text-[11px] before:tw-absolute before:-tw-inset-2 before:tw-content-['']",
                onDark
                    ? 'tw-bg-slate-200 tw-text-slate-900 hover:tw-bg-white'
                    : 'tw-bg-slate-600 tw-text-white hover:tw-bg-slate-700 dark:tw-bg-slate-300 dark:tw-text-slate-900 dark:hover:tw-bg-white',
                rest.className
            )}
        >
            <i className="fa-solid fa-question"></i>
        </Component>
    )
}
