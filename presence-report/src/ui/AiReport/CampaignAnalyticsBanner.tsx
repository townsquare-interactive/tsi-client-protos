// Prototype: closing promo on the AI Report. The whole banner is one link to Campaign Analytics.
import { useSearchParams } from '@/hooks/useSearchParams'

/** Overlapping circles rising from the lower right, like the updates card at the top. Darker than the banner, so white text stays readable */
const BannerShapes = () => (
    <svg aria-hidden viewBox="0 0 560 240" className="tw-pointer-events-none tw-absolute tw-bottom-0 tw-right-0 tw-h-[120px] tw-w-[280px] sm:tw-h-[240px] sm:tw-w-[560px]">
        <circle cx="400" cy="260" r="210" className="tw-fill-cyan-600/50" />
        <circle cx="520" cy="150" r="120" className="tw-fill-cyan-700/30" />
        <circle cx="230" cy="290" r="150" className="tw-fill-cyan-700/25" />
    </svg>
)

export default function CampaignAnalyticsBanner() {
    const { getPagePath } = useSearchParams()

    return (
        <a
            href={getPagePath('/campaign-analytics')}
            data-analytics-banner
            className="tw-group tw-relative tw-flex tw-flex-col lg:tw-flex-row lg:tw-items-center tw-gap-6 lg:tw-gap-10 tw-overflow-hidden tw-rounded-lg tw-bg-cyan-500 tw-p-6 sm:tw-p-8 lg:tw-px-10 tw-shadow-md"
        >
            <BannerShapes />

            <span className="tw-relative tw-flex-1 tw-text-pretty tw-text-xl sm:tw-text-2xl tw-font-semibold tw-leading-snug tw-text-white">
                See your leads, calls, views and reviews in Campaign Analytics
            </span>

            <span className="tw-relative tw-inline-flex tw-shrink-0 tw-items-center tw-justify-center tw-gap-2 tw-rounded-md tw-bg-white tw-px-5 tw-py-2.5 tw-font-semibold tw-text-cyan-800 tw-transition-colors group-hover:tw-bg-cyan-50">
                Open Campaign Analytics
                <span aria-hidden className="tw-transition-transform group-hover:tw-translate-x-1">
                    <i className="fa-solid fa-arrow-right"></i>
                </span>
            </span>
        </a>
    )
}
