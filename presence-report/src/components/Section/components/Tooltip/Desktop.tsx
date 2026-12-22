import { Popover, Transition } from '@headlessui/react'
import { useState, type ComponentProps } from 'react'
import clsx from 'clsx'
import TooltipButton from './Button'
import type { TooltipEntity } from '@/components/Section/types'

import Header from './Header'
import Content from './Content'

type TooltipDesktopProps = ComponentProps<'div'> & {
    tooltip: TooltipEntity
    /** Prototype: small gray button that sits beside a title, with the pop-up opening to its right */
    compact?: boolean
}

export default function TooltipDesktop(props: TooltipDesktopProps) {
    const { tooltip, className, compact = false } = props

    const [visible, setVisible] = useState(false)

    const onShow = () => setVisible(true)
    const onClose = () => setVisible(false)

    return (
        <Popover className={clsx('tw-relative', className)}>
            <TooltipButton onClick={onShow} as={Popover.Button} compact={compact} />

            {visible && <div role="presentation" className="tw-fixed tw-inset-0 tw-bg-transparent tw-z-10" onClick={onClose} />}

            <Transition
                appear
                show={visible}
                afterLeave={onClose}
                enter="tw-transition tw-duration-100 tw-ease-out"
                enterFrom="tw-transform tw-scale-95 tw-opacity-0"
                enterTo="tw-transform tw-scale-100 tw-opacity-100"
                leave="tw-transition tw-duration-75 tw-ease-out"
                leaveFrom="tw-transform tw-scale-100 tw-opacity-100"
                leaveTo="tw-transform tw-scale-95 tw-opacity-0"
                className="tw-relative tw-z-10"
            >
                <Popover.Panel static className={clsx('tw-absolute tw-top-0 tw-mt-3 tw-w-[350px]', compact ? 'tw-left-0' : 'tw-right-0')}>
                    <div className="tw-bg-white dark:tw-bg-slate-900 tw-shadow-md tw-ring-[5px] tw-ring-slate-900/10 dark:tw-ring-[#394C7A]/40 tw-rounded-lg tw-overflow-hidden">
                        <Header.Desktop>{tooltip.title}</Header.Desktop>
                        <Content content={tooltip.content} />
                    </div>
                </Popover.Panel>
            </Transition>
        </Popover>
    )
}
