import { type PropsWithChildren } from 'react'
import Tooltip from '../Tooltip'
import type { TooltipEntity } from '@/components/Section/types'

type SectionTitleProps = PropsWithChildren & {
    tooltip?: TooltipEntity
}

export default function Title(props: SectionTitleProps) {
    const { children, tooltip } = props

    return (
        <div className="tw-flex tw-justify-between tw-items-center tw-mb-3">
            <h3 className="tw-font-medium tw-text-xl tw-text-slate-600 dark:tw-text-slate-400">{children}</h3>

            {tooltip && (
                <>
                    <Tooltip.Desktop className="tw-hidden md:tw-block" tooltip={tooltip} />
                    <Tooltip.Mobile className="md:tw-hidden" tooltip={tooltip} />
                </>
            )}
        </div>
    )
}
