import normalizeNumber from '@/helpers/normalizers/normalizeNumber'
import normalizeToCompactNumber from '@/helpers/normalizers/normalizeToCompactNumber/normalizeToCompactNumber'
import Details from '@/components/Details'

type FooterItemProps = {
    title: string
    description?: string
    impressions: number | 'N/A'
    clicks: number | 'N/A'
}

export default function FooterItem(props: FooterItemProps) {
    const { title, description, impressions, clicks } = props

    return (
        <div className="tw-grid lg:tw-grid-cols-2 tw-justify-stretch tw-flex-col lg:tw-flex-row tw-flex-1 tw-py-4 tw-px-7 lg:tw-px-8 tw-items-center">
            <div className="tw-flex tw-justify-between lg:tw-flex-col tw-gap-1.5 tw-font-semibold tw-text-base lg:tw-text-lg tw-text-wrap tw-mb-2 lg:tw-mb-0">
                <p className="tw-text-slate-600 dark:tw-text-slate-300">{title}</p>
                <p className="tw-text-slate-800 dark:tw-text-slate-200">{description}</p>
            </div>

            <div className="tw-flex tw-flex-col md:tw-flex-row tw-gap-3 tw-flex-grow">
                <Details label="Impressions" value={normalizeToCompactNumber(impressions)} icon={'fa-eye'} />
                <Details label="Clicks" value={normalizeNumber(clicks)} icon={'fa-arrow-pointer'} />
            </div>
        </div>
    )
}
