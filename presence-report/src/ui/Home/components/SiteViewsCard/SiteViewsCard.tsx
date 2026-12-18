import DeviceDetails from './components/DeviceDetails'
import Details from '@/components/Details'
import type { ApiResponseTraffic } from '@/types/api'
import normalizeNumber from '@/helpers/normalizers/normalizeNumber'
import normalizePercent from '@/helpers/normalizers/normalizePercent'
import Card, { type CardContainerProps } from '@/components/Card'
// import { faEye, faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons'
// import { faUserGroupSimple } from '@fortawesome/pro-solid-svg-icons'
import TotalStats from '../TotalStats'
import extractIndicatorType from '@/helpers/extractIndicatorType'

export interface SiteViewsCardProps extends CardContainerProps {
    data: ApiResponseTraffic
}

export default function SiteViewsCard(props: SiteViewsCardProps) {
    const { data, ...rest } = props

    const total = normalizeNumber(data.totalViewsByPeriod)
    const lifetime = normalizeNumber(data.lifetimePageViewsTotal)
    const byDevice = {
        desktop: {
            sum: normalizeNumber(data.byDevice.desktop.pageViewsSum),
            percent: normalizePercent(data.byDevice.desktop.pageViewsPercent),
        },
        mobileAndTablet: {
            sum: normalizeNumber(data.byDevice.mobileAndTablet.pageViewsSum),
            percent: normalizePercent(data.byDevice.mobileAndTablet.pageViewsPercent),
        },
    }
    const bySource = {
        search: normalizePercent(data.bySource.searchPercent),
        refferal: normalizePercent(data.bySource.referralPercent),
        direct: normalizePercent(data.bySource.directPercent),
    }

    return (
        <Card.Container {...rest}>
            <div className="xl:tw-grid xl:tw-grid-cols-2 tw-divide-y md:tw-divide-x xl:tw-divide-y-0 tw-divide-slate-200 dark:tw-divide-slate-800">
                <TotalStats label="Total Views" total={total} lifetime={lifetime} indicatorChangeType={extractIndicatorType(data.periodChange)} />

                <Card.Body
                    variant="secondary"
                    className="!tw-p-0 tw-flex tw-flex-col md:tw-flex-row tw-flex-grow tw-divide-y md:tw-divide-y-0 md:tw-divide-x tw-divide-slate-200 dark:tw-divide-slate-800"
                >
                    <DeviceDetails label="Desktop Views" pageViews={byDevice.desktop} />
                    <DeviceDetails label="Mobile & Tablet Views" pageViews={byDevice.mobileAndTablet} />
                </Card.Body>
            </div>

            <Card.Footer className="tw-flex tw-flex-col md:tw-flex-row md:tw-items-center md:tw-gap-6 xl:tw-gap-48">
                <p className="tw-text-base tw-text-slate-600 dark:tw-text-slate-400 tw-font-semibold tw-mb-4 md:tw-mb-0">Traffic Sources</p>

                <div className="tw-flex tw-flex-col md:tw-flex-row tw-gap-3 tw-flex-grow">
                    <Details
                        label="Search"
                        value={bySource.search}
                        icon="fa-magnifying-glass"
                        iconClassName="!tw-w-4"
                        aria-label={`The share of the search traffic source is ${bySource.search}`}
                    />
                    <Details
                        label="Referral"
                        value={bySource.refferal}
                        icon="fa-user-group-simple"
                        aria-label={`The share of the referral traffic source is ${bySource.refferal}`}
                    />
                    <Details label="Direct" value={bySource.direct} icon="fa-eye" aria-label={`The share of the direct traffic source is ${bySource.direct}`} />
                </div>
            </Card.Footer>
        </Card.Container>
    )
}
