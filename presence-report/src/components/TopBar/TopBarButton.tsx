import Button from '@/components/Button'
import type { PropsWithChildren, ReactNode } from 'react'

type TopBarButtonProps = PropsWithChildren & {
    icon: ReactNode
    href: string
}

export default function TopBarButton(props: TopBarButtonProps) {
    const { children, icon, href } = props

    return (
        <Button
            as="a"
            variant="primary"
            type="ghost"
            size="sm"
            className="tw-flex tw-gap-1.5 dark:tw-text-cyan-400 tw-text-xs tw-font-medium !tw-rounded-full !tw-py-1 !tw-px-1 !tw-pl-2 hover:tw-bg-cyan-50 hover:dark:tw-bg-cyan-900 hover:tw-border-cyan-50 hover:dark:tw-border-cyan-900"
            href={href}
            target="_blank"
            referrerPolicy="no-referrer"
        >
            {children}
            <div className="tw-w-5 tw-h-5 tw-flex tw-rounded-full tw-bg-cyan-500 dark:tw-bg-cyan-400 tw-justify-center tw-items-center">{icon}</div>
        </Button>
    )
}
