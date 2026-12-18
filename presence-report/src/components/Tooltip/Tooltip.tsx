import './Tooltip.style.css'
import type { ReactNode } from 'react'
import Tippy from '@tippyjs/react/headless'

interface TooltipProps {
    content: string
    children: ReactNode
}

export default function Tooltip(props: TooltipProps) {
    const { content, children } = props

    return (
        <Tippy
            render={(attrs) => (
                <div id="tooltip" tabIndex={-1} {...attrs}>
                    {content}
                    <div id="arrow" data-popper-arrow="" />
                </div>
            )}
        >
            <span className="tw-inline-block">{children}</span>
        </Tippy>
    )
}
