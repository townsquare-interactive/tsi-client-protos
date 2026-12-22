import type { PropsWithChildren, ReactNode } from 'react'
import type { TooltipEntity } from '@/components/Section/types'
import Title from '../Title'

type SectionContainerProps = PropsWithChildren & {
    title: string
    tooltip?: TooltipEntity
    /** Prototype: small text beside the title, like a date stamp */
    meta?: ReactNode
}

export default function SectionContainer(props: SectionContainerProps) {
    const { title, tooltip, meta, children } = props

    return (
        <div>
            <Title tooltip={tooltip} meta={meta}>
                {title}
            </Title>
            {children}
        </div>
    )
}
