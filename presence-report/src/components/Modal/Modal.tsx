import { FragmentElement } from '@/types/global'
import { Dialog, Transition } from '@headlessui/react'
import clsx from 'clsx'
import { type PropsWithChildren, type ReactNode } from 'react'

export interface ModalProps {
    isOpen: boolean
    footer?: ReactNode
    className?: string
    closeModal: () => void
    afterClose?: () => void
}

export default function Modal(props: PropsWithChildren<ModalProps>) {
    const { isOpen, footer, children, className, closeModal, afterClose } = props

    return (
        <Transition appear show={isOpen} as={FragmentElement} data-testid="modal" afterLeave={afterClose}>
            <Dialog as="div" className="tw-relative tw-z-50" onClose={closeModal} data-testid="modal-wrapper">
                <Transition.Child
                    as={FragmentElement}
                    enter="tw-ease-out tw-duration-300"
                    enterFrom="tw-opacity-0"
                    enterTo="tw-opacity-100"
                    leave="tw-ease-in tw-duration-200"
                    leaveFrom="tw-opacity-100"
                    leaveTo="tw-opacity-0"
                >
                    <div className="tw-fixed tw-inset-0 tw-bg-black/25" />
                </Transition.Child>

                <Transition.Child
                    enter="tw-ease-out tw-duration-300"
                    enterFrom="tw-opacity-0 tw-scale-95"
                    enterTo="tw-opacity-100 tw-scale-100"
                    leave="tw-ease-in tw-duration-200"
                    leaveFrom="tw-opacity-100 tw-scale-100"
                    leaveTo="tw-opacity-0 tw-scale-95"
                    as={FragmentElement}
                >
                    <Dialog.Panel className="tw-fixed tw-inset-0 tw-flex tw-flex-col tw-w-full tw-min-h-full">
                        <div className="tw-overflow-hidden tw-flex tw-flex-grow tw-bg-white dark:tw-bg-slate-900">
                            <div className={clsx('tw-flex tw-flex-1 tw-flex-col tw-w-full', className)}>{children}</div>
                        </div>

                        <div className="tw-bg-white dark:tw-bg-slate-900 tw-border-t tw-border-slate-200 dark:tw-border-slate-800">{footer}</div>
                    </Dialog.Panel>
                </Transition.Child>
            </Dialog>
        </Transition>
    )
}
