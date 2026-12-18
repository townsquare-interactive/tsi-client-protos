import Content from './components/Content'
import { type AdLocationsData } from '../types'

import normalizeNumber from '@/helpers/normalizers/normalizeNumber/normalizeNumber'

export type MobileCardItemProps = {
    data: AdLocationsData
}

export default function MobileCardItem(props: MobileCardItemProps) {
    const { data } = props

    return (
        <>
            <div className="tw-flex tw-items-center tw-mb-3">
                <div className="tw-flex-1 tw-text-slate-800 dark:tw-text-slate-200 tw-text-base tw-font-bold tw-leading-none">{data.city_name}</div>
            </div>
            <Content title="Region Name" value={data.region_name} />
            <Content title="Impressions" value={normalizeNumber(data.impressions)} />
            <Content title="Clicks" value={data.clicks} />
        </>
    )
}
