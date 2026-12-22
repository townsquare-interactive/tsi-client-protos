import { type PropsWithChildren, type ReactNode } from 'react'
import Tooltip from '../Tooltip'
import type { TooltipEntity } from '@/components/Section/types'

type SectionTitleProps = PropsWithChildren & {
    tooltip?: TooltipEntity
    /** Prototype: small text beside the title, like a date stamp */
    meta?: ReactNode
}

export default function Title(props: SectionTitleProps) {
    const { children, tooltip, meta } = props

    return (
        <div className="tw-flex tw-justify-between tw-items-center tw-mb-3">
            <div className="tw-flex tw-flex-wrap tw-items-baseline tw-gap-x-3 tw-gap-y-1">
                <h3 className="tw-font-medium tw-text-xl tw-text-slate-600 dark:tw-text-slate-400">{children}</h3>
                {meta && <p className="tw-text-sm tw-text-slate-500 dark:tw-text-slate-400">{meta}</p>}
            </div>

            {tooltip && (
                <>
                    <Tooltip.Desktop className="tw-hidden md:tw-block" tooltip={tooltip} />
                    <Tooltip.Mobile className="md:tw-hidden" tooltip={tooltip} />
                </>
            )}
        </div>
    )
}
