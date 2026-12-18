import ApiQueryState from '@/components/ApiQueryState'
import { useApiQuery } from '@/hooks/useApiQuery'
import type { ApiData } from '@/types/api'
import MarketingCard from '@/ui/Home/components/MarketingCard/MarketingCard'
import { mockedApiData } from '@/ui/Home/data/mockedApiData'

type ApiResponse = Pick<ApiData, 'marketing'>

export default function MarketingContainer() {
    const result = useApiQuery<ApiResponse>('/reporting/overview/marketing')

    const data = result.data?.marketing ?? mockedApiData.marketing
    const error = result.error

    return (
        <div className="tw-grid xl:tw-grid-cols-2 tw-gap-6">
            <ApiQueryState error={error}>
                <MarketingCard campaignName="Marketing" data={data.marketingCampaigns} />
            </ApiQueryState>

            <ApiQueryState error={error}>
                <MarketingCard campaignName="Automated" data={data.automatedCampaigns} />
            </ApiQueryState>
        </div>
    )
}
