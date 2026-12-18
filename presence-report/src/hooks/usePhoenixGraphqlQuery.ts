import { useQuery } from '@tanstack/react-query'
import { sampleLocalTargeting } from '@/mock/data'

const USE_SAMPLE_DATA: boolean = true

interface PhoenixGraphqlPayload {
    query: string
    variables?: Record<string, unknown>
}

const fetchData = async (payload: PhoenixGraphqlPayload) => {
    // Prototype: always use sample data (set USE_SAMPLE_DATA to false to hit /api/graphql)
    if (USE_SAMPLE_DATA) {
        await new Promise((resolve) => setTimeout(resolve, 300))

        return structuredClone(sampleLocalTargeting)
    }

    const response = await fetch('/api/graphql', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            query: payload.query,
            variables: payload.variables,
        }),
    })

    const result = await response.json()

    return result
}

export const usePhoenixGraphqlQuery = (uniqueQueryKey: string, payload: PhoenixGraphqlPayload) => {
    const result = useQuery({
        queryKey: ['phoenix-graphql', uniqueQueryKey],
        queryFn: () => fetchData(payload),
        refetchOnWindowFocus: false,
        keepPreviousData: true,
        retry: false,
    })

    return {
        ...result,
        isLoadingOrFetching: result.isLoading || result.isFetching,
    }
}
