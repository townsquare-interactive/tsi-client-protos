/* eslint-disable react/no-array-index-key */
import { useState } from 'react'

export type ErrorEntity = {
    title: string
    description: string
    errors?: string[]
}

export default function Error(props: ErrorEntity) {
    const { title, description, errors } = props
    const [collapsed, setCollapsed] = useState(true)

    return (
        <div className="tw-p-12 tw-rounded-md tw-border tw-border-slate-300 dark:tw-border-slate-600 tw-bg-white dark:tw-bg-slate-900 tw-max-w-[970px] tw-m-auto tw-flex tw-flex-col lg:tw-flex-row tw-gap-6 tw-items-start">
            <i className="fa-solid fa-face-monocle tw-text-orange-500 tw-basis-12 tw-h-12 tw-grow-0 tw-shrink-0"></i>

            <div className="tw-flex tw-flex-1 tw-flex-col tw-text-slate-600 dark:tw-text-slate-400">
                <p className="tw-text-4xl tw-font-bold tw-text-slate-900 dark:tw-text-slate-100">{title}</p>
                <p
                    className="tw-mt-2 tw-text-2xl [&>a]:tw-text-cyan-600 dark:[&>a]:tw-text-cyan-400"
                    dangerouslySetInnerHTML={{
                        __html: description,
                    }}
                />

                {errors && (
                    <div className="tw-mt-9">
                        <button className="tw-text-lg tw-flex tw-items-center tw-gap-2" onClick={() => setCollapsed(!collapsed)}>
                            Error Information{' '}
                            {collapsed ? <i className="fa-solid fa-caret-right tw-w-3 tw-h-3"></i> : <i className="fa-solid fa-caret-down tw-w-3 tw-h-3"></i>}
                        </button>

                        {!collapsed && (
                            <div className="tw-bg-slate-200 dark:tw-bg-slate-800 tw-px-6 tw-py-3 tw-text-base tw-mt-3">
                                {errors.map((error, index) => (
                                    <p key={`error-${index}`}>{error}</p>
                                ))}
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    )
}
