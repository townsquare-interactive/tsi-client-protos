import Card from '@/components/Card'
import type { IndicatorType } from '@/components/Indicator'
import FooterStats from './components/FooterStats'
import BodyStats from './components/BodyStats'

export interface ReviewCardProps {
    header: {
        title: string
        description: string
        stats: {
            value: string
            type: IndicatorType
        }
    }

    footer: {
        label: string
        value: string
    }
}

export default function ReviewCard(props: ReviewCardProps) {
    const { header, footer } = props

    return (
        <Card.Container>
            <Card.Body>
                <BodyStats title={header.title} description={header.description} indicator={{ value: header.stats.value, changeType: header.stats.type }} />
            </Card.Body>

            <Card.Footer className="tw-gap-3 xl:tw-gap-6 tw-flex tw-grow tw-flex-col xl:tw-flex-row">
                <FooterStats label={footer.label} value={footer.value} />
            </Card.Footer>
        </Card.Container>
    )
}
