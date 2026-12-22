import Mobile from './components/Mobile'
import Desktop from './components/Desktop'
import type { ComponentProps } from 'react'
import clsx from 'clsx'
import type { PeriodFilterValue } from '@/helpers/filters/types'

/**
 * Prototype:
 * `periods` limits which date choices show; leave it out for all of them.
 * `inHeader` fits the bar into a section header (small button on phones, no fill behind Select Dates).
 * `onDark` lightens the text for a dark header.
 */
export type DateRangeOptions = { periods?: PeriodFilterValue[]; inHeader?: boolean; onDark?: boolean }

type SelectDateRangeProps = ComponentProps<'div'> & DateRangeOptions

export default function SelectDateRange({ periods, inHeader, onDark, ...props }: SelectDateRangeProps) {
    return (
        <>
            {/* Visible only for mobile, hidden for tablet and desktop */}
            <div {...props} className={clsx('md:tw-hidden', props.className)}>
                <Mobile periods={periods} inHeader={inHeader} onDark={onDark} />
            </div>

            {/* Visible for tablet and desktop */}
            <div {...props} className={clsx('tw-hidden md:tw-flex md:tw-justify-between', props.className)}>
                <Desktop periods={periods} inHeader={inHeader} onDark={onDark} />
            </div>
        </>
    )
}
