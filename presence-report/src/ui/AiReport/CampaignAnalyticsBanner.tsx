// Prototype: closing promo on the AI Report. The whole banner is one link to Campaign Analytics.
import clsx from 'clsx'
import { useSearchParams } from '@/hooks/useSearchParams'

// Leads, calls, views and reviews, in the order the headline names them
const ICONS = ['fa-user-plus', 'fa-phone', 'fa-eye', 'fa-star']

export default function CampaignAnalyticsBanner() {
    const { getPagePath } = useSearchParams()

    return (
        <a
            href={getPagePath('/campaign-analytics')}
            data-analytics-banner
            className="tw-group tw-flex tw-flex-col lg:tw-flex-row lg:tw-items-center tw-gap-6 lg:tw-gap-10 tw-rounded-lg tw-bg-gradient-to-r tw-from-cyan-800 tw-to-cyan-600 tw-p-6 sm:tw-p-8 lg:tw-px-10 tw-shadow-md"
        >
            <span aria-hidden className="tw-flex tw-shrink-0 tw-gap-2">
                {ICONS.map((icon) => (
                    <span
                        key={icon}
                        className="tw-flex tw-h-11 tw-w-11 tw-items-center tw-justify-center tw-rounded-inner tw-bg-white/15 tw-text-lg tw-text-white"
                    >
                        <i className={clsx('fa-solid', icon)}></i>
                    </span>
                ))}
            </span>

            <span className="tw-flex-1 tw-text-xl sm:tw-text-2xl tw-font-semibold tw-leading-snug tw-text-white">
                See your leads, calls, views and reviews in Campaign Analytics
            </span>

            <span className="tw-inline-flex tw-shrink-0 tw-items-center tw-justify-center tw-gap-2 tw-rounded-md tw-bg-white tw-px-5 tw-py-2.5 tw-font-semibold tw-text-cyan-800 tw-transition-colors group-hover:tw-bg-cyan-50">
                Open Campaign Analytics
                <span aria-hidden className="tw-transition-transform group-hover:tw-translate-x-1">
                    <i className="fa-solid fa-arrow-right"></i>
                </span>
            </span>
        </a>
    )
}
