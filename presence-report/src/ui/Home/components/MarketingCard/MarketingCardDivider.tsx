import clsx from 'clsx'

interface MarketingCardDividerProps {
    vertical?: boolean
}

export default function MarketingCardDivider(props: MarketingCardDividerProps) {
    const { vertical } = props
    const commonClassNames = 'tw-border-slate-200 dark:tw-border-slate-800'

    if (vertical) {
        return <div className={clsx('tw-border-l tw-mx-3 md:tw-mx-6', commonClassNames)} />
    }

    return <div className={clsx('tw-border-t tw-my-3 md:tw-my-6', commonClassNames)} />
}
