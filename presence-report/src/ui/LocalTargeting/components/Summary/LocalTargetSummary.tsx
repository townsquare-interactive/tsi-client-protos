import FooterItem from './FooterItem'
import TotalImpressions from './TotalImpressions'
import Card from '@/components/Card'
import BusinessGenerationDetails from '@/components/BusinessGenerationDetails'

import normalizeNumber from '@/helpers/normalizers/normalizeNumber'
import normalizePercentDecimal from '../../helpers/normalizePercentDecimal'

type DataEntity = {
    clicks: number
    impressions: number
    ctr: number
}

export type LocalTargetingSummaryProps = {
    data: {
        total: DataEntity
        desktop: DataEntity
        mobile: DataEntity
        topGeo: {
            title: string
            impressions: number | 'N/A'
            clicks: number | 'N/A'
        }
    }
}

export default function LocalTargetSummary(props: LocalTargetingSummaryProps) {
    const { data } = props

    const hasTopGeo = data.topGeo.title !== 'N/A'

    return (
        <Card.Container className="tw-mt-9 !tw-bg-transparent">
            <div className="tw-flex tw-flex-col xl:tw-flex-row">
                <TotalImpressions data={data.total} />

                <div className="tw-flex-1 tw-grid tw-grid-cols-1 lg:tw-grid-cols-2 tw-divide-y lg:tw-divide-y-0 lg:tw-divide-x tw-divide-primary-light dark:tw-divide-primary-dark bg-gradient lg:tw-rounded-tr-lg">
                    <BusinessGenerationDetails
                        label="Desktop"
                        data={{
                            countByPeriod: data.desktop.impressions,
                            periodChange: 1,
                            details: [`${normalizeNumber(data.desktop.clicks)} Clicks`, `${normalizePercentDecimal(data.desktop.ctr)} CTR`],
                        }}
                    />

                    <BusinessGenerationDetails
                        label="Mobile + Devices"
                        data={{
                            countByPeriod: data.mobile.impressions,
                            periodChange: 1,
                            details: [`${normalizeNumber(data.mobile.clicks)} Clicks`, `${normalizePercentDecimal(data.mobile.ctr)} CTR`],
                        }}
                    />
                </div>
            </div>

            {hasTopGeo && (
                <Card.Footer className="tw-flex tw-flex-col lg:tw-flex-row !tw-p-0">
                    <FooterItem title="Top Geo-Target" description={data.topGeo.title} impressions={data.topGeo.impressions} clicks={data.topGeo.clicks} />
                </Card.Footer>
            )}
        </Card.Container>
    )
}
