import Content from './components/Content'
import Button from '@/components/Button/Button'
import { type PerformanceTable } from '../types'

import normalizeToCompactNumber from '@/helpers/normalizers/normalizeToCompactNumber/normalizeToCompactNumber'
import normalizePercentDecimal from '@/ui/LocalTargeting/helpers/normalizePercentDecimal'

export type MobileCardItemProps = {
    data: PerformanceTable
    setTable: (arg: boolean) => void
}

export default function MobileCardItem(props: MobileCardItemProps) {
    const { data, setTable } = props

    return (
        <div className="tw-py-3">
            <div className="tw-flex-1">
                <p className="tw-text-slate-800 dark:tw-text-slate-200 tw-text-base tw-font-bold tw-leading-none tw-mb-1.5">{data.month}</p>

                <Content title="Impressions" value={normalizeToCompactNumber(data.impressions)} hasIcon iconColor="cyan" />
                <Content title="Clicks" value={data.clicks} hasIcon iconColor="slate" />
                <Content title="CTR" value={normalizePercentDecimal(data.ctr)} hasIcon iconColor="orange" />
                <div className="tw-text-center">
                    <Button variant="primary" type="ghost" size="sm" onClick={() => setTable(true)}>
                        View as Table
                    </Button>
                </div>
            </div>
        </div>
    )
}
