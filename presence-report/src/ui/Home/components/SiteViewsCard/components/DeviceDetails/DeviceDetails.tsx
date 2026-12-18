import Card from '@/components/Card'
import PageView from '../PageView'

export interface DeviceDetailsProps {
    label: string
    pageViews: {
        sum: string
        percent: string
    }
}

export default function DeviceDetails(props: DeviceDetailsProps) {
    const { label, pageViews } = props
    const labelLowerCased = label.toLowerCase()

    return (
        <Card.Body className="tw-flex-1 tw-flex tw-flex-col tw-p-6 xl:tw-p-8">
            <p className="tw-text-base tw-font-semibold tw-text-slate-600 dark:tw-text-slate-400 tw-mb-4">{label}</p>

            <div className="tw-flex tw-flex-1 tw-gap-3">
                <PageView label={pageViews.sum} aria-label={`The sum of ${labelLowerCased} is ${pageViews.sum}`} />
                <PageView label={pageViews.percent} aria-label={`The percent of ${labelLowerCased} is ${pageViews.percent}`} />
            </div>
        </Card.Body>
    )
}
