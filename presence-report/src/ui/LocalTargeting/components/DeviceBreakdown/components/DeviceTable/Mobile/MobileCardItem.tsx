import Content from './components/Content'
import Button from '@/components/Button/Button'
import { type DeviceTypes } from '../types'
import normalizePercentDecimal from '@/ui/LocalTargeting/helpers/normalizePercentDecimal'
import normalizeNumber from '@/helpers/normalizers/normalizeNumber/normalizeNumber'
import { useIsDarkMode } from '@/hooks/useIsDarkMode'

export type MobileCardItemProps = {
    data: DeviceTypes
    setTable: (arg: boolean) => void
}

export default function MobileCardItem(props: MobileCardItemProps) {
    const { data, setTable } = props
    const isDarkMode = useIsDarkMode()
    const color = isDarkMode ? data.color.dark : data.color.light

    return (
        <>
            <div className="tw-flex tw-items-center tw-justify-between">
                <div className="tw-flex-1 tw-text-cyan-400 dark:tw-text-cyan-600 tw-text-base tw-font-bold tw-leading-none" style={{ color }}>
                    {data.deviceType}
                </div>

                {/* TODO: Uncomment this when backend will return data */}
                {/* <ChangeIcon type={data.change}></ChangeIcon> */}
            </div>

            <div className="tw-mt-3">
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
