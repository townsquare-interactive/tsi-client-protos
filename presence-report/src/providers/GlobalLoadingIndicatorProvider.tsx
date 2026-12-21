import { Transition } from '@headlessui/react'
import { useIsFetching } from '@tanstack/react-query'
import clsx from 'clsx'
import { type PropsWithChildren } from 'react'

type GlobalLoadingIndicatorProviderProps = PropsWithChildren & {
    loadingIndicatorClassNames?: string
}

export default function GlobalLoadingIndicatorProvider(props: GlobalLoadingIndicatorProviderProps) {
    const isFetching = useIsFetching()

    return (
        <div className="tw-relative">
            <Transition
                show={!!isFetching}
                enterFrom="tw-opacity-0"
                enterTo="tw-opacity-100"
                leaveFrom="tw-opacity-100"
                leaveTo="tw-opacity-0"
                className={clsx(
                    'tw-transition-opacity tw-duration-75 tw-shadow tw-backdrop-blur-sm tw-max-w-2xl tw-mt-12 tw-mx-auto tw-absolute tw-inset-x-0 tw-rounded-md tw-p-6 tw-flex tw-gap-6 tw-items-center tw-border tw-text-slate-900 tw-bg-cyan-200/50 tw-border-cyan-300 dark:tw-text-white dark:tw-bg-slate-500/50 dark:tw-border-slate-600',
                    props.loadingIndicatorClassNames
                )}
            >
                {/* Prototype: standard ring spinner in place of the spinning circle-nodes icon */}
                <span
                    role="status"
                    aria-label="Loading"
                    className="tw-shrink-0 tw-w-8 tw-h-8 tw-rounded-full tw-border-4 tw-border-cyan-300 tw-border-t-cyan-700 tw-animate-spin dark:tw-border-slate-600 dark:tw-border-t-white"
                ></span>
                <p className="tw-text-xl">Please wait while your report is loading...</p>
            </Transition>

            <div className={clsx('tw-transition-opacity', isFetching ? 'tw-opacity-0 tw-pointer-events-none' : 'tw-delay-100')}>{props.children}</div>
        </div>
    )
}
