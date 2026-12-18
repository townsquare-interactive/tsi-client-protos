import { useState } from 'react'
import Button from '@/components/Button'
import { Dialog, Transition } from '@headlessui/react'
import MobileLinks from './MobileLinks'
import { FragmentElement } from '@/types/global'

export default function MobileMenu() {
    const [isOpen, setIsOpen] = useState(false)

    const openModal = () => {
        setIsOpen(true)
    }

    const closeModal = () => {
        setIsOpen(false)
    }

    return (
        <>
            <Button className="-tw-scale-x-100" onClick={openModal}>
                <i className="fa-solid fa-bars-sort tw-w-5 tw-h-5"></i>
            </Button>

            <Transition appear show={isOpen} as={FragmentElement}>
                <Dialog as="div" className="tw-relative tw-z-50" onClose={closeModal}>
                    <Transition.Child
                        enter="tw-ease-out tw-duration-300"
                        enterFrom="tw-opacity-0 tw-scale-95"
                        enterTo="tw-opacity-100 tw-scale-100"
                        leave="tw-ease-in tw-duration-200"
                        leaveFrom="tw-opacity-100 tw-scale-100"
                        leaveTo="tw-opacity-0 tw-scale-95"
                        as={FragmentElement}
                    >
                        <Dialog.Panel className="tw-fixed tw-inset-0 tw-flex tw-flex-col tw-w-full tw-min-h-full tw-bg-white dark:tw-bg-slate-900 tw-p-6">
                            <MobileLinks />

                            <button
                                className="tw-flex tw-justify-center tw-items-center tw-self-center tw-rounded-full tw-w-12 tw-h-12 tw-border tw-border-slate-200 dark:tw-border-slate-600"
                                onClick={closeModal}
                            >
                                <i className="fa-solid fa-xmark tw-w-3 tw-h-6 tw-text-slate-600 dark:tw-text-slate-400"></i>
                            </button>
                        </Dialog.Panel>
                    </Transition.Child>
                </Dialog>
            </Transition>
        </>
    )
}
