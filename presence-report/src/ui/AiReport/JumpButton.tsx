// Prototype: jumps down to a section of the report. Styled like a selected tab.
import type { ReactNode } from 'react'
import clsx from 'clsx'

export default function JumpButton({ href, className, children }: { href: `#${string}`; className?: string; children: ReactNode }) {
    return (
        <a
            href={href}
            className={clsx(
                'tw-relative tw-inline-flex tw-items-center tw-gap-2 tw-rounded-md tw-bg-white dark:tw-bg-slate-700 tw-px-3 tw-py-1.5 tw-text-sm tw-font-medium tw-text-slate-700 dark:tw-text-white tw-transition-colors hover:tw-bg-cyan-100 dark:hover:tw-bg-slate-600',
                className
            )}
        >
            {children}
            <i className="fa-solid fa-arrow-down tw-text-xs"></i>
        </a>
    )
}
