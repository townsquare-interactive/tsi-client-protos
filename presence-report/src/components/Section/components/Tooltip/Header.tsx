import './Header.style.css'
import clsx from 'clsx'
import type { PropsWithChildren } from 'react'

// Use the same bg color as for body
const COMMON_CLASSNAMES = 'tooltip-header-bg tw-px-6 tw-pt-4 tw-text-lg tw-font-medium dark:tw-text-white'

function TooltipHeaderDesktop(props: PropsWithChildren) {
    return <div className={clsx('tw-pb-3', COMMON_CLASSNAMES)}>{props.children}</div>
}

function TooltipHeaderMobile(props: PropsWithChildren & { onClose: () => void }) {
    const { children, onClose } = props

    return (
        <div className={clsx('tw-pb-4 !tw-pt-6 tw-flex tw-items-center tw-justify-between', COMMON_CLASSNAMES)}>
            {children}

            <button className="tw-w-8 tw-h-8 tw-bg-white tw-rounded-full" onClick={onClose}>
                <i className="fa-solid fa-xmark tw-text-slate-600"></i>
            </button>
        </div>
    )
}

export default {
    Desktop: TooltipHeaderDesktop,
    Mobile: TooltipHeaderMobile,
}
