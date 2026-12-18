import clsx from 'clsx'
import { useSwiperContext } from '../SwiperContext'

export default function SwiperPagination() {
    const { pagination } = useSwiperContext()
    const steps = Array.from(new Array(pagination.indexes.total), (_, index) => index)

    return (
        <div className="tw-flex tw-items-center tw-justify-center tw-gap-1.5 tw-pb-3 tw-pt-6">
            {steps.map((step) => (
                <div
                    key={`pagination-${step}`}
                    className={clsx('tw-w-2.5 tw-h-2.5 tw-rounded-full tw-bg-slate-300 dark:tw-bg-slate-600 tw-transition-all', {
                        'tw-bg-slate-500 tw-w-6': pagination.indexes.current === step,
                    })}
                />
            ))}
        </div>
    )
}
