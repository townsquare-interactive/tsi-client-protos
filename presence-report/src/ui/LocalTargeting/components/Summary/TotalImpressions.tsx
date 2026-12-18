import MainStats from '@/components/MainStats'

import normalizeNumber from '@/helpers/normalizers/normalizeNumber'
import normalizeToCompactNumber from '@/helpers/normalizers/normalizeToCompactNumber'
import normalizePercentDecimal from '../../helpers/normalizePercentDecimal'

interface TotalImpressionsProps {
    className?: string
    data: {
        impressions: number
        clicks: number
        ctr: number
    }
}

export default function TotalImpressions(props: TotalImpressionsProps) {
    const { data } = props

    return (
        <MainStats
            title="Total Impressions"
            value={`${normalizeToCompactNumber(data.impressions)}`}
            texts={[{ value: `${normalizeNumber(data.clicks)} Clicks` }, { value: `${normalizePercentDecimal(data.ctr)} CTR` }]}
            indicatorType="up"
            variant="slate"
            className="xl:tw-basis-[526px]"
        />
    )
}
