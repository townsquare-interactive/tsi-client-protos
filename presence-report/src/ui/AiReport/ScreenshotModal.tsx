// Prototype: the real screenshot of an AI's answer, over the report. Some are very tall, so the picture scrolls between a fixed title and footer.
// The live version will show the answer as rendered HTML, with the business name marked in yellow. The API only sends pictures for now, and those have no marks.
import { useState } from 'react'
import { Dialog, Transition } from '@headlessui/react'
import clsx from 'clsx'
import { FragmentElement } from '@/types/global'

type ScreenshotModalProps = {
    isOpen: boolean
    onClose: () => void
    picture: string
    engine: string
    question: string
    /** "Real AI answer, saved Dec 16, 2026." */
    note?: string
}

export default function ScreenshotModal({ isOpen, onClose, picture, engine, question, note }: ScreenshotModalProps) {
    const [status, setStatus] = useState<'loading' | 'ready' | 'failed'>('loading')

    return (
        <Transition appear show={isOpen} as={FragmentElement} afterLeave={() => setStatus('loading')}>
            <Dialog as="div" className="tw-relative tw-z-50" onClose={onClose}>
                <Transition.Child
                    as={FragmentElement}
                    enter="tw-ease-out tw-duration-200"
                    enterFrom="tw-opacity-0"
                    enterTo="tw-opacity-100"
                    leave="tw-ease-in tw-duration-150"
                    leaveFrom="tw-opacity-100"
                    leaveTo="tw-opacity-0"
                >
                    <div className="tw-fixed tw-inset-0 tw-bg-slate-950/70" />
                </Transition.Child>

                <div className="tw-fixed tw-inset-0 tw-flex tw-items-center tw-justify-center sm:tw-p-8">
                    <Transition.Child
                        as={FragmentElement}
                        enter="tw-ease-out tw-duration-200"
                        enterFrom="tw-opacity-0 tw-scale-95"
                        enterTo="tw-opacity-100 tw-scale-100"
                        leave="tw-ease-in tw-duration-150"
                        leaveFrom="tw-opacity-100 tw-scale-100"
                        leaveTo="tw-opacity-0 tw-scale-95"
                    >
                        <Dialog.Panel
                            data-screenshot-modal
                            className="tw-flex tw-h-full sm:tw-h-auto tw-max-h-full tw-w-full tw-max-w-5xl tw-flex-col tw-overflow-hidden sm:tw-rounded-lg tw-bg-white dark:tw-bg-slate-900 tw-shadow-xl"
                        >
                            <div className="tw-flex tw-items-start tw-gap-4 tw-border-b tw-border-slate-200 dark:tw-border-slate-800 tw-px-6 tw-py-4">
                                <Dialog.Title className="tw-mr-auto tw-text-slate-600 dark:tw-text-slate-300">
                                    <span className="tw-block tw-text-sm tw-font-semibold tw-text-slate-900 dark:tw-text-white">{engine}</span>
                                    {question}
                                </Dialog.Title>
                                <button
                                    type="button"
                                    onClick={onClose}
                                    aria-label="Close"
                                    className="-tw-mr-2 tw-flex tw-h-8 tw-w-8 tw-shrink-0 tw-items-center tw-justify-center tw-rounded-md tw-text-lg tw-text-slate-600 dark:tw-text-white hover:tw-bg-slate-200 dark:hover:tw-bg-slate-600"
                                >
                                    <i className="fa-solid fa-xmark"></i>
                                </button>
                            </div>

                            <div tabIndex={0} aria-label="Screenshot" className="tw-min-h-0 tw-flex-1 tw-overflow-auto">
                                {status !== 'ready' && (
                                    <p className="tw-px-6 tw-py-24 tw-text-center tw-text-sm tw-text-slate-500 dark:tw-text-slate-300">
                                        {status === 'loading' ? 'Loading the screenshot…' : 'This screenshot didn’t load. Close this and try again.'}
                                    </p>
                                )}
                                <img
                                    src={picture}
                                    alt={`${engine}’s answer to: ${question}`}
                                    onLoad={() => setStatus('ready')}
                                    onError={() => setStatus('failed')}
                                    className={clsx('tw-w-full', status !== 'ready' && 'tw-hidden')}
                                />
                            </div>

                            {note && (
                                <p className="tw-border-t tw-border-slate-200 dark:tw-border-slate-800 tw-bg-slate-50 dark:tw-bg-slate-950 tw-px-6 tw-py-3 tw-text-sm tw-text-slate-600 dark:tw-text-slate-300">
                                    {note}
                                </p>
                            )}
                        </Dialog.Panel>
                    </Transition.Child>
                </div>
            </Dialog>
        </Transition>
    )
}
