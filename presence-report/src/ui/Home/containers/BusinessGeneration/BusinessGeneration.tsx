import ApiQueryState from '@/components/ApiQueryState'
import { useApiQuery } from '@/hooks/useApiQuery'
import type { ApiData } from '@/types/api'
import { mockedApiData } from '@/ui/Home/data/mockedApiData'
import BusinessGenerationCard from '@/ui/Home/components/BusinessGenerationCard'

type ApiResponse = Pick<ApiData, 'businessGeneration'>

export default function BusinessGenerationContainer() {
    const result = useApiQuery<ApiResponse>('/reporting/overview/business-generation')
    const data = result.data?.businessGeneration ?? mockedApiData.businessGeneration

    return (
        <ApiQueryState error={result.error}>
            <BusinessGenerationCard data={data} />
        </ApiQueryState>
    )
}
