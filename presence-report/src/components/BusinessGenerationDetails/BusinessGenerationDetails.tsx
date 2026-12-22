import getAriaLabel from '@/helpers/getAriaLabel'
import Indicator from '@/components/Indicator'
import normalizeNumber from '@/helpers/normalizers/normalizeNumber'
import type { ApiShortStats } from '@/types/api'
import extractIndicatorType from '@/helpers/extractIndicatorType'

export type BusinessGenerationDetailsData = ApiShortStats & {
    details?: string[]
}

export interface BusinessGenerationDetailsProps {
    label: string
    data: BusinessGenerationDetailsData
}

export default function BusinessGenerationDetails(props: BusinessGenerationDetailsProps) {
    const { label, data } = props
    const type = extractIndicatorType(data.periodChange)
    const value = normalizeNumber(data.countByPeriod)

    return (
        <div className="tw-px-8 tw-py-6 tw-flex tw-flex-1 tw-flex-col tw-gap-4">
            <p className="tw-text-slate-600 dark:tw-text-slate-300 tw-font-semibold tw-text-base">{label}</p>

            <div className="tw-bg-white tw-relative dark:tw-bg-slate-900 tw-border-slate-200 dark:tw-border-slate-800 tw-border tw-rounded-inner tw-flex tw-flex-col tw-basis-[105px] tw-justify-end">
                <Indicator type={type} className="tw-absolute tw-top-2 tw-right-2" ariaEntityLabel={label} />

                <div className="tw-pb-3 tw-px-4 tw-flex tw-justify-between tw-items-end">
                    <p className="tw-font-bold tw-text-5xl tw-text-cyan-400" aria-label={getAriaLabel(label, value)}>
                        {value}
                    </p>

                    {data.details && (
                        <div className="tw-flex tw-flex-col tw-items-end">
                            {data.details.map((detail, index) => (
                                <p key={`detail-entity-${index}`} className="tw-text-xs tw-font-semibold tw-text-slate-600 dark:tw-text-slate-300">
                                    {detail}
                                </p>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
