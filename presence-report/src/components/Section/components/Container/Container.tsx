import type { PropsWithChildren } from 'react'
import type { TooltipEntity } from '@/components/Section/types'
import Title from '../Title'

type SectionContainerProps = PropsWithChildren & {
    title: string
    tooltip?: TooltipEntity
}

export default function SectionContainer(props: SectionContainerProps) {
    const { title, tooltip, children } = props

    return (
        <div>
            <Title tooltip={tooltip}>{title}</Title>
            {children}
        </div>
    )
}
