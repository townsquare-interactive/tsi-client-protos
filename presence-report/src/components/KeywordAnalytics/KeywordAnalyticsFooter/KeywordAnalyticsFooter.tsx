import Card from '@/components/Card'
import FooterItem, { type FooterItemProps } from './components/FooterItem'

type FooterEntity = Pick<FooterItemProps, 'title' | 'searchesCount' | 'places'>

export type KeywordAnalyticsFooterProps = {
    highestGrowth: FooterEntity
    highestRank: FooterEntity
}

export default function KeywordAnalyticsFooter(props: KeywordAnalyticsFooterProps) {
    const { highestGrowth, highestRank } = props

    return (
        <Card.Footer className="tw-flex tw-flex-col lg:tw-grid lg:tw-grid-cols-2 !tw-p-0 tw-divide-y lg:tw-divide-x lg:tw-divide-y-0 tw-divide-primary-light dark:tw-divide-primary-dark">
            <FooterItem title="Highest Growth" description={highestGrowth.title} searchesCount={highestGrowth.searchesCount} places={highestGrowth.places} />
            <FooterItem title="Highest Rank" description={highestRank.title} searchesCount={highestRank.searchesCount} places={highestRank.places} />
        </Card.Footer>
    )
}
