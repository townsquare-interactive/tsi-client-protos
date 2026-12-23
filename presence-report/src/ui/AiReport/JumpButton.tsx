// Prototype: jumps down to a section of the report. Same cyan as the primary Button.
import type { ReactNode } from 'react'
import clsx from 'clsx'

type Props = {
    href: `#${string}`
    /** Large goes with the intro's text, small fits inside a card */
    size?: 'small' | 'large'
    className?: string
    children: ReactNode
}

export default function JumpButton({ href, size = 'small', className, children }: Props) {
    return (
        <a
            href={href}
            className={clsx(
                'tw-relative tw-inline-flex tw-items-center tw-rounded-md tw-bg-cyan-500 tw-text-white tw-transition-colors hover:tw-bg-cyan-600 active:tw-bg-cyan-700',
                size === 'large' ? 'tw-px-6 tw-py-3 tw-text-lg tw-font-semibold' : 'tw-px-3 tw-py-1.5 tw-text-sm tw-font-medium',
                className
            )}
        >
            {children}
        </a>
    )
}
