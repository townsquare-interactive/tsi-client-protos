import { Popover as ReactPopover, Transition } from '@headlessui/react'
import type { PropsWithChildren } from 'react'
import Button from '@/components/Button'
import clsx from 'clsx'

export interface PopoverProps {
    isOpen: boolean
    label: string
    buttonClassName?: string
    onOpen: () => void
    onClose: () => void
    afterClose?: () => void
}

export default function Popover(props: PropsWithChildren<PopoverProps>) {
    const { label, children, isOpen, buttonClassName, onOpen, onClose, afterClose } = props

    return (
        <ReactPopover className="tw-relative">
            <Button
                size="tab"
                variant="secondary"
                type="ghost"
                as={ReactPopover.Button}
                className={clsx('tw-gap-x-1 tw-items-center', buttonClassName)}
                onClick={onOpen}
            >
                {label}
                <i className="fa-solid fa-caret-down tw-w-2.5 tw-h-5 tw-mx-1.5" />
            </Button>

            {isOpen && <div role="presentation" className="tw-fixed tw-inset-0 tw-bg-transparent tw-z-50" data-testid="popover-backdrop" onClick={onClose} />}

            <Transition
                appear
                show={isOpen}
                afterLeave={afterClose}
                enter="tw-transition tw-duration-100 tw-ease-out"
                enterFrom="tw-transform tw-scale-95 tw-opacity-0"
                enterTo="tw-transform tw-scale-100 tw-opacity-100"
                leave="tw-transition tw-duration-75 tw-ease-out"
                leaveFrom="tw-transform tw-scale-100 tw-opacity-100"
                leaveTo="tw-transform tw-scale-95 tw-opacity-0"
                className="tw-relative tw-z-50"
            >
                <ReactPopover.Panel static className="tw-absolute tw-z-50 tw-top-0 tw-right-0 tw-mt-3">
                    {children}
                </ReactPopover.Panel>
            </Transition>
        </ReactPopover>
    )
}
