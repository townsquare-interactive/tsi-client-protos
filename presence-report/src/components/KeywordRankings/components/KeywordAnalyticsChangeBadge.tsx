import ChangeBadge from '@/components/ChangeBadge'
import type { ChangeBadgeProps } from '@/components/ChangeBadge/ChangeBadge'
import clsx from 'clsx'

type KeywordAnalyticsChangeBadgeProps = ChangeBadgeProps

const KeywordAnalyticsChangeBadge = (props: KeywordAnalyticsChangeBadgeProps) => {
    const { labelClassName, containerClassName, ...rest } = props

    return <ChangeBadge {...rest} labelClassName={clsx('!tw-text-2xs', labelClassName)} containerClassName={clsx('tw-min-w-[50px]', containerClassName)} />
}

export default KeywordAnalyticsChangeBadge
