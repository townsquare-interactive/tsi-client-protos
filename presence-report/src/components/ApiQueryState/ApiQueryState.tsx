import type { FailureResponse } from '@/hooks/useApiQuery'
import clsx from 'clsx'
import type { PropsWithChildren } from 'react'

type QueryContainerProps = PropsWithChildren & {
    error: FailureResponse | null
    containerClassName?: string
    errorContainerClassName?: string
}

export default function ApiQueryState(props: QueryContainerProps) {
    const { error, containerClassName, errorContainerClassName } = props

    return (
        <div className={clsx('tw-relative', containerClassName)}>
            {props.children}

            {error && (
                <div
                    className={clsx(
                        'tw-absolute tw-inset-0 tw-bg-white/90 dark:tw-bg-slate-700/80 dark:tw-text-white tw-rounded-lg tw-flex tw-justify-center tw-items-center',
                        errorContainerClassName
                    )}
                >
                    <p className="tw-text-lg tw-font-medium">Unable to fetch data.</p>
                </div>
            )}
        </div>
    )
}
