import { Dialog, Transition } from '@headlessui/react'
import { FragmentElement } from '@/types/global.ts'
import { useState, useMemo, useRef } from 'react'
import type { SerpScreenshotUrls } from '@/components/KeywordRankings/types.ts'
import NoResults from '@/components/KeywordRankings/components/NoResults'
import Image from '@/components/KeywordRankings/components/Image'
import Tooltip from '@/components/Tooltip'

type ModalProps = {
    currentKeyword: string
    serpScreenshotUrls: SerpScreenshotUrls[]
}

export default function Modal(props: ModalProps) {
    const { currentKeyword, serpScreenshotUrls } = props
    const [activeKeyword, setActiveKeyword] = useState(currentKeyword)
    const [isOpen, setIsOpen] = useState(false)
    const contentRef = useRef<HTMLDivElement>(null)

    const activeSerpScreenshot = useMemo(() => {
        return serpScreenshotUrls.find((item) => {
            return item.keyword === activeKeyword
        })?.serpScreenshotUrl
    }, [serpScreenshotUrls, activeKeyword])

    const changeKeywordByOffset = (offset: number) => {
        const currentIndex = serpScreenshotUrls.findIndex((item) => item.keyword === activeKeyword)
        const index = (currentIndex + offset + serpScreenshotUrls.length) % serpScreenshotUrls.length

        setActiveKeyword(serpScreenshotUrls[index].keyword)

        contentRef.current?.scrollTo({ top: 0, behavior: 'auto' })
    }

    const onPrevious = () => changeKeywordByOffset(-1)

    const onNext = () => changeKeywordByOffset(1)

    const onShow = () => setIsOpen(true)

    const onHide = () => setIsOpen(false)

    return (
        <>
            <Tooltip content="View Search Results">
                <button
                    onClick={onShow}
                    className="tw-text-xs tw-text-white tw-bg-orange-500 tw-rounded-full tw-w-[24px] tw-h-[24px] tw-shadow-[1px_1px_8px_0px_rgb(var(--tw-color)),0px_2px_5px_0px_rgb(var(--tw-color))] tw-shadow-orange-100 dark:tw-text-black dark:tw-shadow-none"
                >
                    <i className="fa-solid fa-eye" />
                </button>
            </Tooltip>
            <Transition appear show={isOpen} as={FragmentElement} data-testid="modal">
                <Dialog
                    as="div"
                    className="tw-fixed tw-inset-0 tw-z-50 tw-flex tw-items-end md:tw-items-center tw-justify-center"
                    onClose={onHide}
                    data-testid="modal-wrapper"
                >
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
                        <Dialog.Panel className="tw-w-full tw-h-full md:tw-max-h-[500px] md:tw-min-h-[500px] tw-rounded-none md:tw-max-w-2xl md:tw-mx-auto md:tw-my-20 md:tw-rounded-2xl tw-bg-white dark:tw-bg-slate-900 tw-shadow-xl tw-transform tw-overflow-hidden">
                            <div className="tw-flex tw-flex-col tw-h-full">
                                <div className="tw-py-1.5 tw-px-3 tw-bg-primary-100 tw-flex tw-flex-row tw-items-center tw-justify-between dark:tw-bg-slate-700">
                                    <p className="tw-text-2xs tw-text-slate-900 tw-font-medium dark:tw-text-white">Search Engine Results Page</p>
                                    <button
                                        className="tw-w-5 tw-h-5 tw-bg-white tw-rounded-full tw-flex tw-items-center tw-justify-center dark:tw-bg-base-900"
                                        onClick={onHide}
                                    >
                                        <i className="fa-solid fa-xmark tw-text-slate-600 dark:tw-text-white tw-text-2xs"></i>
                                    </button>
                                </div>
                                <div className="tw-flex-grow tw-overflow-auto tw-border-y tw-border-slate-200 dark:tw-border-slate-800" ref={contentRef}>
                                    {activeSerpScreenshot ? (
                                        <Image src={activeSerpScreenshot} alt={activeKeyword} className="tw-w-full tw-h-auto tw-object-contain" />
                                    ) : (
                                        <NoResults />
                                    )}
                                </div>
                                <div className="tw-py-1.5 tw-px-3 tw-flex tw-flex-row tw-items-center tw-justify-between dark:tw-bg-slate-900">
                                    <p className="tw-text-2xs tw-text-slate-900 tw-font-bold dark:tw-text-white">"{activeKeyword}"</p>
                                    <div className="tw-flex tw-flex-row tw-items-center tw-gap-1">
                                        <button
                                            onClick={onPrevious}
                                            className="tw-text-xs tw-w-[28px] tw-h-[20px] tw-text-slate-600 dark:tw-text-white dark:tw-bg-slate-950 tw-rounded-2xl"
                                        >
                                            <i data-testid="chevron-left" className="fa-solid fa-chevron-left" />
                                        </button>
                                        <button
                                            onClick={onNext}
                                            className="tw-text-xs tw-w-[28px] tw-h-[20px] tw-text-slate-600 dark:tw-text-white dark:tw-bg-slate-950 tw-rounded-2xl"
                                        >
                                            <i data-testid="chevron-right" className="fa-solid fa-chevron-right" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </Dialog.Panel>
                    </Transition.Child>
                </Dialog>
            </Transition>
        </>
    )
}
