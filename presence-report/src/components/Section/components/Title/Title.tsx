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
        // Prototype: matches the AI Report section headers, with help beside the title instead of at the far right
        <div className="tw-mb-6 tw-flex tw-flex-wrap tw-items-center tw-gap-x-3 tw-gap-y-1">
            <div className="tw-flex tw-items-center tw-gap-x-3">
                <h3 className="tw-text-lg sm:tw-text-xl tw-font-medium tw-text-slate-600 dark:tw-text-slate-300">{children}</h3>

                {tooltip && (
                    <>
                        <Tooltip.Desktop className="tw-hidden md:tw-block" tooltip={tooltip} />
                        <Tooltip.Mobile className="md:tw-hidden" tooltip={tooltip} />
                    </>
                )}
            </div>

            {meta && <p className="tw-text-sm tw-text-slate-500 dark:tw-text-slate-300">{meta}</p>}
        </div>
    )
}
