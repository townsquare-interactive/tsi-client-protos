import { useFeatures } from '@/stores/features.ts'
import type { SerpScreenshotUrls } from '@/components/KeywordRankings/types.ts'
import Modal from '@/components/KeywordRankings/components/Modal'
import { useGreater } from '@/hooks/useBreakpoint.ts'

export type KeywordProps = {
    title: string
    months: number
    serpScreenshotUrls: SerpScreenshotUrls[]
}

export default function Keyword(props: KeywordProps) {
    const { title, months, serpScreenshotUrls } = props
    const features = useFeatures()
    const isTabletOrDesktop = useGreater('md')

    return (
        <div className="tw-flex tw-flex-row tw-items-center tw-gap-3">
            {features.enableSERPResultsReporting && isTabletOrDesktop && (
                <div data-testid="modal">
                    <Modal currentKeyword={title} serpScreenshotUrls={serpScreenshotUrls} />
                </div>
            )}
            <div className="tw-text-left">
                <p className="tw-text-cyan-600 dark:tw-text-cyan-400 tw-font-semibold tw-text-xs lg:tw-text-base tw-leading-none">{title}</p>
                <p className="tw-text-slate-600 dark:tw-text-slate-300 tw-text-2xs md:tw-text-xs tw-font-normal">
                    {months === 1 ? `${months} Month` : `${months} Months`}
                </p>
            </div>
        </div>
    )
}
