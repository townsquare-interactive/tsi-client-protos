import Card from '@/components/Card'
import Indicator, { type IndicatorType } from '@/components/Indicator'
import getAriaLabel from '@/helpers/getAriaLabel'

export interface TotalStatsProps {
    label: string
    indicatorChangeType: IndicatorType
    total: string
    lifetime: string
}

export default function TotalStats(props: TotalStatsProps) {
    const { label, total, lifetime, indicatorChangeType } = props

    return (
        <Card.Body className="tw-flex tw-flex-col tw-justify-between tw-gap-3 md:tw-gap-10 tw-pb-6 tw-text-cyan-400 dark:tw-text-cyan-400">
            <div className="tw-flex tw-justify-between tw-items-center tw-basis-8">
                <p className="tw-text-lg tw-font-semibold">{label}</p>

                <Indicator type={indicatorChangeType} className="tw-w-8 tw-h-8" iconClassName="tw-w-3 tw-h-6" ariaEntityLabel={label} />
            </div>

            <div className="tw-flex tw-flex-col md:tw-flex-row md:tw-justify-between md:tw-items-end tw-gap-3">
                <p className="tw-text-5xl md:tw-text-7xl tw-font-bold" aria-label={getAriaLabel(`${label}`, total)}>
                    {total}
                </p>

                <p
                    className="tw-text-lg tw-font-semibold tw-text-slate-600 dark:tw-text-slate-300"
                    aria-label={getAriaLabel(`${label} lifetime`, lifetime)}
                >{`${lifetime} Lifetime`}</p>
            </div>
        </Card.Body>
    )
}
