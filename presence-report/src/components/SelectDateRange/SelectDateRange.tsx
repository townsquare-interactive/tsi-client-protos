import Mobile from './components/Mobile'
import Desktop from './components/Desktop'
import type { ComponentProps } from 'react'
import clsx from 'clsx'

export default function SelectDateRange(props: ComponentProps<'div'>) {
    return (
        <>
            {/* Visible only for mobile, hidden for tablet and desktop */}
            <div {...props} className={clsx('md:tw-hidden', props.className)}>
                <Mobile />
            </div>

            {/* Visible for tablet and desktop */}
            <div {...props} className={clsx('tw-hidden md:tw-flex md:tw-justify-between', props.className)}>
                <Desktop />
            </div>
        </>
    )
}
