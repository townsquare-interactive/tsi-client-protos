import getAriaLabel from '@/helpers/getAriaLabel'
import normalizeNumber, { type NormalizeValue } from '@/helpers/normalizers/normalizeNumber'
import clsx from 'clsx'

interface MarketingCardStatsItemProps {
    label: string
    value: NormalizeValue
    icon: string
    iconClassName?: string
}

export default function MarketingCardStatsItem(props: MarketingCardStatsItemProps) {
    const { label, value, icon, iconClassName } = props
    const normalizedValue = normalizeNumber(value)

    return (
        <div
            className="tw-py-1 md:tw-py-3 tw-flex tw-flex-row tw-flex-1 tw-justify-between tw-items-end tw-text-slate-600 dark:tw-text-slate-400"
            aria-label={getAriaLabel(label, normalizedValue)}
        >
            <div className="tw-flex tw-items-start tw-flex-col tw-gap-1">
                <div className="tw-w-7 tw-h-7 tw-flex tw-items-center tw-justify-center">
                    <i data-testid={icon} className={`fa-solid ${icon} ${clsx('tw-w-6 tw-h-6', iconClassName)}`} />
                </div>

                <p className="tw-text-xs tw-font-semibold">{label}</p>
            </div>

            <p className="tw-font-bold tw-text-sm md:tw-text-2xl tw-leading-7">{normalizedValue}</p>
        </div>
    )
}
