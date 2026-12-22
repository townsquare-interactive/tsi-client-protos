import getAriaLabel from '@/helpers/getAriaLabel'
import normalizeNumber from '@/helpers/normalizers/normalizeNumber'
import type { ApiNumberOrNA } from '@/types/api'

interface FooterItemProps {
    label: string
    value: ApiNumberOrNA
    icon: string
}

export default function FooterItem(props: FooterItemProps) {
    const { label, value, icon } = props
    const dispayValue = normalizeNumber(value)

    return (
        <div
            className="tw-flex tw-flex-1 tw-justify-between tw-items-center xl:tw-items-end tw-border tw-border-slate-200 dark:tw-border-slate-800 tw-rounded-inner tw-p-2 xl:tw-p-3 tw-text-slate-600 dark:tw-text-slate-300"
            aria-label={getAriaLabel(label, dispayValue)}
        >
            <div className="tw-flex tw-flex-row xl:tw-flex-col tw-items-center xl:tw-items-start tw-gap-1 xl:tw-gap-2">
                {/* Prototype: bigger icon, left-aligned with the label (was centered in a fixed 28px box) */}
                <div className="tw-h-7 tw-flex tw-items-center">
                    <i className={`fa-solid ${icon} tw-text-xl`}></i>
                </div>

                <p className="tw-font-semibold tw-text-xs">{label}</p>
            </div>

            <p className="tw-font-bold tw-text-sm xl:tw-text-2xl">{dispayValue}</p>
        </div>
    )
}
