import Card from '@/components/Card'
import Indicator from '@/components/Indicator'
import MarketingCardStatsItem from './MarketingCardStatsItem'
import MarketingCardDivider from './MarketingCardDivider'
import getAriaLabelByPattern from '@/helpers/getAriaLabelByPattern'
import MarketingCardStatsItemsContainer from './MarketingCardStatsItemsContainer'
import type { ApiMarketing } from '@/types/api'
import normalizeNumber from '@/helpers/normalizers/normalizeNumber'
import extractIndicatorType from '@/helpers/extractIndicatorType'

export interface MarketingCardProps {
    campaignName: string
    data: ApiMarketing
}

export default function MarketingCard(props: MarketingCardProps) {
    const { campaignName, data } = props
    const ariaEntityLabel = `${campaignName} campaigns`

    const stats = {
        countByPeriod: normalizeNumber(data.countByPeriod),
        lifetimeTotal: normalizeNumber(data.lifetimeTotal),
        periodChange: extractIndicatorType(data.periodChange),
    }

    return (
        <Card.Container className="tw-overflow-hidden">
            <div className="md:tw-grid md:tw-grid-cols-3 tw-divide-y md:tw-divide-y-0 md:tw-divide-x tw-divide-slate-200 dark:tw-divide-slate-800">
                <div className="tw-p-6 tw-flex tw-flex-col tw-gap-y-12 md:tw-gap-y-24">
                    <div className="tw-flex tw-justify-between">
                        <div className="tw-text-cyan-400 tw-font-semibold tw-text-lg">
                            <p>{campaignName}</p>
                            <p>Campaigns</p>
                        </div>

                        <Indicator type={stats.periodChange} className="tw-w-8 tw-h-8" iconClassName="tw-w-3 tw-h-6" ariaEntityLabel={ariaEntityLabel} />
                    </div>

                    <div className="tw-flex tw-gap-3 tw-flex-col">
                        <p
                            className="tw-font-bold tw-text-cyan-400 tw-text-5xl"
                            aria-label={getAriaLabelByPattern(`The count by period value of {label} is ${stats.countByPeriod}`, ariaEntityLabel)}
                        >
                            {stats.countByPeriod}
                        </p>

                        <p
                            className="tw-font-semibold tw-text-slate-600 dark:tw-text-slate-300 tw-text-lg"
                            aria-label={getAriaLabelByPattern(`The lifetime value of {label} is ${stats.lifetimeTotal}`, ariaEntityLabel)}
                        >
                            {stats.lifetimeTotal} Lifetime
                        </p>
                    </div>
                </div>

                <Card.Body variant="secondary" className="tw-col-span-2 tw-py-6 tw-flex-1 tw-flex tw-flex-col">
                    <p className="tw-text-slate-600 dark:tw-text-slate-300 tw-font-semibold tw-text-base tw-mb-4">Emails/SMS</p>

                    <div className="tw-flex tw-flex-col tw-grow">
                        <MarketingCardStatsItemsContainer>
                            <MarketingCardStatsItem label="Sent" value={data.emailSms.sentSum} icon={'fa-paper-plane'} iconClassName="!tw-w-4 !tw-h-6" />
                            <MarketingCardDivider vertical />
                            <MarketingCardStatsItem
                                label="Delivered"
                                value={data.emailSms.deliveredSum}
                                icon={'fa-inbox-full'}
                                iconClassName="!tw-w-4 !tw-h-6"
                            />
                        </MarketingCardStatsItemsContainer>

                        <MarketingCardDivider />

                        <MarketingCardStatsItemsContainer>
                            <MarketingCardStatsItem label="Viewed" value={data.emailSms.viewedSum} icon={'fa-eyes'} iconClassName="!tw-w-5 !tw-h-6" />
                            <MarketingCardDivider vertical />
                            <MarketingCardStatsItem
                                label="Clicked"
                                value={data.emailSms.clickedSum}
                                icon={'fa-envelope-open'}
                                iconClassName="!tw-w-4 !tw-h-6"
                            />
                        </MarketingCardStatsItemsContainer>
                    </div>
                </Card.Body>
            </div>
        </Card.Container>
    )
}
