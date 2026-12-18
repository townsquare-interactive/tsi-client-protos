import { useSearchParams } from '@/hooks/useSearchParams'
import type { ComponentProps } from 'react'

type LinkProps = ComponentProps<'a'> & {
    href: string
    searchParams?: Record<string, string>
    keepAppliedFilters?: boolean
}

export default function Link(props: LinkProps) {
    const { href, searchParams, children, keepAppliedFilters, ...rest } = props
    const { getPagePath } = useSearchParams()

    return (
        <a {...rest} href={getPagePath(href, searchParams, keepAppliedFilters)}>
            {children}
        </a>
    )
}
