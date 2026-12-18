import type { ComponentProps, ElementType } from 'react'
import clsx from 'clsx'

type TooltipButtonProps<T extends ElementType> = ComponentProps<ElementType> & {
    as?: T
}

export default function TooltipButton<T extends ElementType>(props: TooltipButtonProps<T>) {
    const { as: Component = 'button', ...rest } = props

    return (
        <Component
            {...rest}
            className={clsx('tw-w-8 tw-h-8 tw-text-slate-600 dark:tw-text-slate-900 tw-bg-white tw-rounded-full tw-shadow-sm', rest.className)}
        >
            <i className="fa-solid fa-question"></i>
        </Component>
    )
}
