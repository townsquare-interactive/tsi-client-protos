// Prototype: a row that sticks under the top nav and gets a full-width slate bar behind it. The AI Report's section headers and Campaign Analytics' date bar share it.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import clsx from 'clsx'

/** True once the row has reached its sticky position under the top nav */
function useIsStuck() {
    const ref = useRef<HTMLDivElement>(null)
    const [isStuck, setIsStuck] = useState(false)

    useEffect(() => {
        const check = () => {
            const row = ref.current
            if (row) setIsStuck(row.getBoundingClientRect().top <= parseFloat(getComputedStyle(row).top))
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

type Props = {
    className?: string
    children: (isStuck: boolean) => ReactNode
}

export default function StickyBar({ className, children }: Props) {
    const { ref, isStuck } = useIsStuck()

    return (
        // Sticks right under the top nav, which is 52px tall and 60px from xl up
        <div ref={ref} data-sticky-header className={clsx('tw-sticky tw-top-[52px] xl:tw-top-[60px] tw-z-20', className)}>
            {/* The bar: only shows when stuck, and runs the full browser width while the content keeps the page width */}
            <div
                aria-hidden
                className={clsx(
                    'tw-pointer-events-none tw-absolute tw-inset-y-0 tw-left-1/2 -tw-z-10 tw-w-screen -tw-translate-x-1/2 tw-bg-slate-600 tw-shadow-md tw-transition-opacity tw-duration-150',
                    isStuck ? 'tw-opacity-100' : 'tw-opacity-0'
                )}
            ></div>

            {children(isStuck)}
        </div>
    )
}
