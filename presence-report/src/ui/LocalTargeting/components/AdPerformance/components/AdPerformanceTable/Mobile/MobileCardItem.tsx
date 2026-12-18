import Content from './components/Content'
import type { AdPerformance } from '../types'
import Button from '@/components/Button/Button'
import normalizeNumber from '@/helpers/normalizers/normalizeNumber/normalizeNumber'
import normalizePercentDecimal from '@/ui/LocalTargeting/helpers/normalizePercentDecimal'
import { capitalize } from '@/ui/LocalTargeting/components/AdPerformance/helpers/capitalize.ts'
import ColorIcon from '@/ui/LocalTargeting/components/DeviceBreakdown/components/DeviceTable/Icons/ColorIcon'
import ChangeIcon from '@/ui/LocalTargeting/components/DeviceBreakdown/components/DeviceTable/Icons/ChangeIcon'

export type MobileCardItemProps = {
    data: AdPerformance
    setTable: (arg: boolean) => void
}

export default function MobileCardItem(props: MobileCardItemProps) {
    const { data, setTable } = props
    const displayName = capitalize(data.adType)

    return (
        <>
            <div className="tw-flex tw-items-center tw-mb-1">
                <div className="tw-flex-none">
                    <ColorIcon iconColor="" />
                </div>
                <div className="tw-flex-1 tw-text-slate-800 dark:tw-text-slate-200 tw-text-base tw-font-bold tw-leading-none">{displayName}</div>
                <ChangeIcon type={data.change}></ChangeIcon>
            </div>
            <div>
                <Content title="Impressions" value={normalizeNumber(data.impressions)} />
                <Content title="Clicks" value={data.clicks} />
                <Content title="CTR" value={normalizePercentDecimal(data.ctr)} />
                <div className="tw-text-center">
                    <Button variant="primary" type="ghost" size="sm" onClick={() => setTable(true)}>
                        View as Table
                    </Button>
                </div>
            </div>
        </>
    )
}
