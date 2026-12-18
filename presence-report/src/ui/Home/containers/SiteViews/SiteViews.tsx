import ApiQueryState from '@/components/ApiQueryState'
import { useApiQuery } from '@/hooks/useApiQuery'
import SiteViewsCard from '@/ui/Home/components/SiteViewsCard'
import { mockedApiData } from '@/ui/Home/data/mockedApiData'
import type { ApiData } from '@/types/api'

type ApiResponse = Pick<ApiData, 'traffic'>

export default function SiteViewsContainer() {
    const result = useApiQuery<ApiResponse>('/reporting/overview/site-views')
    const data = result.data?.traffic ?? mockedApiData.traffic

    return (
        <ApiQueryState error={result.error}>
            <SiteViewsCard data={data} />
        </ApiQueryState>
    )
}
