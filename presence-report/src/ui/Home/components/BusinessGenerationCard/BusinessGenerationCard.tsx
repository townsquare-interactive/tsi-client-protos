import Card from '@/components/Card'
import TotalStats from '../TotalStats'
import BusinessGenerationDetails from '@/components/BusinessGenerationDetails'
import type { ApiResponseBusinessGeneration } from '@/types/api'
import normalizeCurrency from '@/helpers/normalizers/normalizeCurrency'
import extractIndicatorType from '@/helpers/extractIndicatorType'

export type BusinessGenerationCardProps = {
    data: ApiResponseBusinessGeneration
}

export default function BusinessGenerationCard(props: BusinessGenerationCardProps) {
    const { data } = props

    return (
        <Card.Container className="tw-overflow-hidden xl:tw-grid xl:tw-grid-cols-2 tw-divide-y xl:tw-divide-y-0 xl:tw-divide-x tw-divide-slate-200 dark:tw-divide-slate-800">
            <TotalStats
                label="Payments"
                total={normalizeCurrency(data.payments.countByPeriod)}
                lifetime={normalizeCurrency(data.payments.lifetimeTotal)}
                indicatorChangeType={extractIndicatorType(data.payments.periodChange)}
            />

            <Card.Body
                variant="secondary"
                className="!tw-p-0 md:tw-divide-x tw-divide-y md:tw-divide-y-0 tw-divide-slate-200 dark:tw-divide-slate-800 tw-flex tw-flex-col md:tw-flex-row"
            >
                <BusinessGenerationDetails label="Estimates Generated" data={data.estimatesGenerated} />
                <BusinessGenerationDetails label="Invoices Generated" data={data.invoicesGenerated} />
            </Card.Body>
        </Card.Container>
    )
}
