import MainStats from '@/components/MainStats'
import normalizeNumber from '@/helpers/normalizers/normalizeNumber'
import extractIndicatorType from '@/helpers/extractIndicatorType'
import type { ApiResponseBusinessManagment } from '@/types/api'
import getAriaLabel from '@/helpers/getAriaLabel'

interface LeadsProps {
    data: ApiResponseBusinessManagment['leads']
}

export default function Leads(props: LeadsProps) {
    const { data } = props

    const countByPeriod = normalizeNumber(data.countByPeriod)
    const lifetimeTotal = normalizeNumber(data.lifetimeTotal)

    return (
        <MainStats
            title="Lead Count"
            value={countByPeriod}
            ariaValueLabel={getAriaLabel('lead count by period', countByPeriod)}
            texts={[{ value: `${lifetimeTotal} Lifetime`, aria: getAriaLabel('lifetime lead count', lifetimeTotal) }]}
            indicatorType={extractIndicatorType(data.periodChange)}
        />
    )
}
