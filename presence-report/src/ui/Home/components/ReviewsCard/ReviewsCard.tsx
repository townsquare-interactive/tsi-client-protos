import ReviewCard from '../ReviewCard'
import extractIndicatorType from '@/helpers/extractIndicatorType'
import normalizeRating from '@/helpers/normalizers/normalizeRating'
import normalizeNumber from '@/helpers/normalizers/normalizeNumber'
import type { ApiResponseReviews } from '@/types/api'

type ReviewsCardProps = {
    data: ApiResponseReviews
}

export default function ReviewsCard(props: ReviewsCardProps) {
    const { data } = props

    return (
        <ReviewCard
            header={{
                title: 'Review Count & Avg Score',
                description: 'Last 30 Days',
                stats: {
                    type: extractIndicatorType(data.periodChange),
                    value: normalizeRating(data.averageScoreByPeriod, 1),
                },
            }}
            footer={{
                label: 'Reviews',
                value: normalizeNumber(data.reviewCountByPeriod),
            }}
        />
    )
}
