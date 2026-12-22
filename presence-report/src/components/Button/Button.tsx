import clsx from 'clsx'
import type { ComponentPropsWithoutRef, ElementType } from 'react'

type ButtonSize = 'sm' | 'tab' | 'base' | 'lg'
type ButtonVariant = 'primary' | 'secondary' | 'light'
type ButtonType = 'standart' | 'ghost'

type ButtonProps<T extends ElementType> = ComponentPropsWithoutRef<T> & {
    as?: T
    size?: ButtonSize
    variant?: ButtonVariant
    /**
     * Note: the `standart` type will be used if the `ghost` type is specified for the `light` variant
     */
    type?: ButtonType
}

export default function Button<T extends ElementType>(props: ButtonProps<T>) {
    const { as: Component = 'button', size = 'base', variant = 'primary', type = 'standart', ...rest } = props

    return (
        <Component
            {...rest}
            className={clsx(
                'tw-group tw-rounded-md tw-font-semibold tw-border tw-inline-flex tw-justify-center tw-items-center tw-align-middle tw-select-none disabled:tw-opacity-50 disabled:tw-pointer-events-none',
                classNamesBySize[size],
                classNamesByVariant[variant][type],
                rest.className
            )}
        />
    )
}

const classNamesBySize: Record<ButtonSize, string> = {
    sm: 'tw-px-2 tw-py-1 tw-text-sm',
    // Prototype: tabs and dropdowns (date bar, AI Report question headers), a touch smaller than a regular button
    tab: 'tw-px-3 tw-py-1.5 tw-text-[15px] tw-leading-5',
    base: 'tw-px-3 tw-py-2 tw-text-base',
    lg: 'tw-px-4 tw-py-2.5 tw-text-lg',
}

const classNamesByVariant: Record<ButtonVariant, Record<ButtonType, string>> = {
    primary: {
        standart:
            'tw-bg-cyan-500 tw-border-cyan-500 hover:tw-bg-cyan-600 hover:tw-border-cyan-600 active:tw-bg-cyan-700 active:tw-border-cyan-700 tw-text-white',
        ghost: 'tw-text-cyan-600 dark:tw-text-cyan-300 tw-border-transparent hover:tw-bg-slate-200 dark:hover:tw-bg-cyan-900 hover:tw-border-slate-200 dark:hover:tw-border-cyan-900 active:tw-bg-cyan-500 dark:active:tw-bg-cyan-500 active:tw-border-cyan-500 dark:active:tw-border-cyan-500 active:tw-text-white',
    },
    secondary: {
        standart:
            'tw-bg-slate-500 tw-border-slate-500 hover:tw-bg-slate-600 hover:tw-border-slate-600 active:tw-bg-slate-700 active:tw-border-slate-700 tw-text-white',
        ghost: 'tw-bg-transparent tw-border-transparent tw-text-slate-600 dark:tw-text-white hover:tw-bg-slate-200 dark:hover:tw-bg-slate-600 hover:tw-border-slate-200 dark:hover:tw-border-slate-600 active:tw-bg-slate-500 dark:active:tw-bg-slate-500 active:tw-border-slate-500 dark:active:tw-border-slate-500 active:tw-text-white',
    },
    light: {
        standart:
            'tw-bg-white dark:tw-bg-slate-800 tw-border-white dark:tw-border-slate-800 tw-text-slate-600 dark:tw-text-white hover:tw-bg-slate-200 dark:hover:tw-bg-slate-700 hover:tw-border-slate-200 dark:hover:tw-border-slate-700 active:tw-bg-slate-700 dark:active:tw-bg-slate-200 active:tw-border-slate-700 dark:active:tw-border-slate-200 active:tw-text-white dark:active:tw-text-slate-800',
        // Note: `ghost` type is equal to the `standart` type for the `light` button variant
        ghost: 'tw-bg-white tw-border-white tw-text-slate-600 hover:tw-bg-slate-200 hover:tw-border-slate-200 active:tw-bg-slate-700 active:tw-border-slate-700 active:tw-text-white',
    },
}
