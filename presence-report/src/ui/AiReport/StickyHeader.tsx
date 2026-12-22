// Prototype: the header v2's report sections share. Title and help on the left, controls on the right. It sticks under the top nav.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import clsx from 'clsx'
import Tooltip from '@/components/Section/components/Tooltip'
import type { TooltipEntity } from '@/components/Section/types'

export type StickyHeaderProps = {
    title: string
    tooltip: TooltipEntity
}

/** True once the header has reached its sticky position under the top nav */
function useIsStuck() {
    const ref = useRef<HTMLDivElement>(null)
    const [isStuck, setIsStuck] = useState(false)

    useEffect(() => {
        const check = () => {
            const header = ref.current
            if (header) setIsStuck(header.getBoundingClientRect().top <= parseFloat(getComputedStyle(header).top))
        }

        check()
        window.addEventListener('scroll', check, { passive: true })
        window.addEventListener('resize', check)
        return () => {
            window.removeEventListener('scroll', check)
            window.removeEventListener('resize', check)
        }
    }, [])

    return { ref, isStuck }
}

type Props = StickyHeaderProps & {
    /** Off for sections that only need the look */
    sticky?: boolean
    children?: (isStuck: boolean) => ReactNode
}

export default function StickyHeader({ title, tooltip, sticky = true, children }: Props) {
    const { ref, isStuck: isAtTop } = useIsStuck()
    const isStuck = sticky && isAtTop

    return (
        // Sticks right under the top nav, which is 52px tall and 60px from xl up
        <div
            ref={ref}
            data-sticky-header={sticky || undefined}
            className={clsx(
                sticky ? 'tw-sticky tw-top-[52px] xl:tw-top-[60px]' : 'tw-relative',
                'tw-z-20 tw-mb-6 tw-flex tw-flex-wrap tw-items-center tw-gap-x-0 sm:tw-gap-x-3 tw-gap-y-2 tw-py-3 sm:tw-py-1.5'
            )}
        >
            {/* The bar: only shows when stuck, and runs the full browser width while the content keeps the page width */}
            {sticky && (
                <div
                    aria-hidden
                    className={clsx(
                        'tw-pointer-events-none tw-absolute tw-inset-y-0 tw-left-1/2 -tw-z-10 tw-w-screen -tw-translate-x-1/2 tw-bg-slate-600 tw-shadow-md tw-transition-opacity tw-duration-150',
                        isStuck ? 'tw-opacity-100' : 'tw-opacity-0'
                    )}
                ></div>
            )}

            <div className="tw-mr-auto tw-flex tw-items-center tw-gap-x-1.5 sm:tw-gap-x-3">
                <h3 className={clsx('tw-text-lg sm:tw-text-xl tw-font-medium', isStuck ? 'tw-text-white' : 'tw-text-slate-600 dark:tw-text-slate-300')}>
                    {title}
                </h3>
                <Tooltip.Desktop className="tw-hidden md:tw-block" tooltip={tooltip} onDark={isStuck} />
                <Tooltip.Mobile className="md:tw-hidden" tooltip={tooltip} onDark={isStuck} />
            </div>

            {children?.(isStuck)}
        </div>
    )
}
