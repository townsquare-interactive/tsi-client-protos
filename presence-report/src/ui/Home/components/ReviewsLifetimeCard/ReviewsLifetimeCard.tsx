import ReviewCard from '../ReviewCard'
import extractIndicatorType from '@/helpers/extractIndicatorType'
import normalizeRating from '@/helpers/normalizers/normalizeRating'
import normalizeNumber from '@/helpers/normalizers/normalizeNumber'
import type { ApiResponseReviews } from '@/types/api'

type ReviewsLifetimeCardProps = {
    data: ApiResponseReviews
}

export default function ReviewsLifetimeCard(props: ReviewsLifetimeCardProps) {
    const { data } = props

    return (
        <ReviewCard
            header={{
                title: 'Total Review Score',
                description: 'Lifetime',
                stats: {
                    type: extractIndicatorType(data.periodChange),
                    value: normalizeRating(data.averageScoreLifetime, 1),
                },
            }}
            footer={{
                label: 'Reviews',
                value: normalizeNumber(data.reviewCountLifetime),
            }}
        />
    )
}
