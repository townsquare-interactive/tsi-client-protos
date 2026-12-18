import type { ComponentProps } from 'react'
import CardBody from '../Card/Body'

import Indicator, { type IndicatorType } from '@/components/Indicator'
import clsx from 'clsx'

type Variant = 'cyan' | 'orange' | 'slate'

type MainStatsText = {
    value: string
    aria?: string
}

type MainStatsProps = ComponentProps<'div'> & {
    title: string
    description?: string
    ariaTitleLabel?: string
    texts: MainStatsText[]
    value: string
    ariaValueLabel?: string
    indicatorType: IndicatorType
    variant?: Variant
}

export default function MainStats(props: MainStatsProps) {
    const { title, ariaTitleLabel, description, texts, value, ariaValueLabel, indicatorType, variant = 'cyan', ...rest } = props
    const classNames = classNamesByVariant[variant]

    return (
        <div {...rest} className={clsx('tw-flex tw-rounded-tl-lg tw-rounded-tr-lg md:-tw-translate-y-6 md:-tw-mb-6', classNames.container, rest.className)}>
            <CardBody className="tw-flex tw-flex-1 tw-flex-col tw-justify-between tw-gap-4 md:tw-gap-16 xl:tw-gap-10 tw-pb-6 tw-text-slate-900">
                <div className="tw-flex tw-justify-between tw-items-start tw-basis-8">
                    <div className="tw-flex tw-flex-col tw-font-semibold tw-gap-y-1">
                        <p className={clsx('tw-text-base xl:tw-text-lg', classNames.infoText)} aria-label={ariaTitleLabel}>
                            {title}
                        </p>

                        {description && <p className={clsx('tw-text-sm', classNames.infoText)}>{description}</p>}
                    </div>

                    <Indicator
                        type={indicatorType}
                        className="tw-w-8 tw-h-8 tw-bg-white dark:tw-bg-slate-800"
                        iconClassName="tw-w-3 tw-h-6 tw-text-slate-900 dark:tw-text-white"
                        ariaEntityLabel="lead count by period"
                    />
                </div>

                <div className="tw-flex tw-gap-3 tw-flex-col md:tw-flex-row md:tw-justify-between md:tw-items-end">
                    <p className={clsx('tw-text-5xl md:tw-text-7xl tw-font-bold', classNames.valueText)} aria-label={ariaValueLabel}>
                        {value}
                    </p>

                    <div className={clsx('tw-text-right tw-text-lg tw-font-semibold', classNames.infoText)}>
                        {texts.map((text) => (
                            <p key={text.value} aria-label={text.aria}>
                                {text.value}
                            </p>
                        ))}
                    </div>
                </div>
            </CardBody>
        </div>
    )
}

const classNamesByVariant: Record<
    Variant,
    {
        container: string
        infoText: string
        titleText?: string
        valueText?: string
    }
> = {
    cyan: {
        container: 'tw-bg-cyan-300',
        infoText: 'tw-text-cyan-800',
    },
    orange: {
        container: 'tw-bg-orange-500',
        infoText: 'tw-text-orange-900',
    },
    slate: {
        container: 'tw-bg-base-900',
        infoText: 'tw-text-cyan-300',
        valueText: 'tw-text-cyan-100',
    },
}
