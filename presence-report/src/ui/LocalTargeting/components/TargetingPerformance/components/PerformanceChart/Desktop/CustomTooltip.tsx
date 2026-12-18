import normalizeToCompactNumber from '@/helpers/normalizers/normalizeToCompactNumber/normalizeToCompactNumber'
import normalizePercentDecimal from '@/ui/LocalTargeting/helpers/normalizePercentDecimal'

export const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
        return (
            <div className="tw-w-[135px] tw-flex tw-flex-col tw-justify-between tw-bg-white tw-border tw-border-base-300 tw-rounded tw-shadow-sm tw-text-base-950 tw-pl-1 tw-pr-3 tw-py-3 dark:tw-bg-base-800 dark:tw-text-white dark:tw-border-base-700">
                <div className="tw-flex tw-flex-row tw-justify-between tw-items-center tw-mb-1">
                    <div className="tw-w-6 tw-h-6 tw-flex tw-items-center tw-justify-center">
                        <i className="fa-circle tw-text-cyan-400 tw-text-xs"></i>
                    </div>
                    <div className="tw-flex tw-flex-1 tw-flex-row tw-justify-between tw-items-center tw-text-sm">
                        <p className="">IMP</p>
                        <p>{`${normalizeToCompactNumber(payload[0].value)}`}</p>
                    </div>
                </div>
                <div className="tw-flex tw-flex-row tw-justify-between tw-items-center tw-mb-1">
                    <div className="tw-w-6 tw-h-6 tw-flex tw-items-center tw-justify-center">
                        <i className="tw-text-base-900 dark:tw-text-slate-200 fa-circle tw-text-xs tw-pl-1"></i>
                    </div>
                    <div className="tw-flex tw-flex-1 tw-flex-row tw-justify-between tw-items-center tw-text-sm">
                        <p className="">CLKS</p>
                        <p>{`${payload[1].value}`}</p>
                    </div>
                </div>
                <div className="tw-flex tw-flex-row tw-justify-between tw-items-center">
                    <div className="tw-w-6 tw-h-6 tw-flex tw-items-center tw-justify-center">
                        <i className="tw-text-orange-500 fa-circle tw-text-xs"></i>
                    </div>
                    <div className="tw-flex tw-flex-1 tw-flex-row tw-justify-between tw-items-center tw-text-sm">
                        <p className="">CTR</p>
                        <p>{`${normalizePercentDecimal(payload[2].value)}`}</p>
                    </div>
                </div>
            </div>
        )
    }

    return null
}
