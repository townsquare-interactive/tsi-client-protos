import ApiQueryState from '@/components/ApiQueryState'
import { useApiQuery } from '@/hooks/useApiQuery'
import type { ApiData } from '@/types/api'
import ReviewsCard from '@/ui/Home/components/ReviewsCard'
import ReviewsLifetimeCard from '@/ui/Home/components/ReviewsLifetimeCard'
import { mockedApiData } from '@/ui/Home/data/mockedApiData'

type ApiResponse = Pick<ApiData, 'reviews'>

export default function FeedbackAndReviewsContainer() {
    const result = useApiQuery<ApiResponse>('/reporting/overview/reviews')

    const data = result.data?.reviews ?? mockedApiData.reviews
    const error = result.error

    return (
        <div className="tw-grid md:tw-grid-cols-2 tw-gap-6">
            <ApiQueryState error={error}>
                <ReviewsCard data={data} />
            </ApiQueryState>

            <ApiQueryState error={error}>
                <ReviewsLifetimeCard data={data} />
            </ApiQueryState>
        </div>
    )
}
