import type { PropsWithChildren } from 'react'

export default function MarketingCardStatsItemsContainer(props: PropsWithChildren) {
    return <div className="tw-flex tw-grow tw-flex-row">{props.children}</div>
}
