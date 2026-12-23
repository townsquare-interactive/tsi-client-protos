// Prototype: the header v2's report sections share. Title and help on the left, controls on the right. It sticks under the top nav.
import type { ReactNode } from 'react'
import clsx from 'clsx'
import StickyBar from '@/components/StickyBar'
import Tooltip from '@/components/Section/components/Tooltip'
import type { TooltipEntity } from '@/components/Section/types'

export type StickyHeaderProps = {
    title: string
    tooltip: TooltipEntity
}

type Props = StickyHeaderProps & {
    children?: (isStuck: boolean) => ReactNode
}

export default function StickyHeader({ title, tooltip, children }: Props) {
    return (
        <StickyBar className="tw-mb-6 tw-flex tw-flex-wrap tw-items-center tw-gap-x-0 sm:tw-gap-x-3 tw-gap-y-2 tw-py-3 sm:tw-py-1.5">
            {(isStuck) => (
                <>
                    <div className="tw-mr-auto tw-flex tw-items-center tw-gap-x-1.5 sm:tw-gap-x-3">
                        <h3 className={clsx('tw-text-lg sm:tw-text-xl tw-font-medium', isStuck ? 'tw-text-white' : 'tw-text-slate-600 dark:tw-text-slate-300')}>
                            {title}
                        </h3>
                        <Tooltip.Desktop className="tw-hidden md:tw-block" tooltip={tooltip} onDark={isStuck} />
                        <Tooltip.Mobile className="md:tw-hidden" tooltip={tooltip} onDark={isStuck} />
                    </div>

                    {children?.(isStuck)}
                </>
            )}
        </StickyBar>
    )
}
