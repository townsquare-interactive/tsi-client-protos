import { $appliedFilters } from '@/stores/filters'
import { useStore } from '@nanostores/react'
import { useSearchParams } from './useSearchParams'
import { useQuery } from '@tanstack/react-query'
import type { ApiFailureResponse, ApiSuccessResponse } from '@/types/api'
import getApiUrl from '@/helpers/getApiUrl'
import { getSamplePayload } from '@/mock/data'

export type FailureResponse = {
    message: string
    errors: string[]
}

export function useApiQuery<QueryData = unknown>(endpoint: string) {
    const filters = useStore($appliedFilters)
    const { searchParams } = useSearchParams()

    const apiURL = getApiUrl(searchParams.env)
    const params = new URLSearchParams({
        ...searchParams,
        ...filters,
    })
    const url = `${apiURL}${endpoint}?${params}`

    const result = useQuery<unknown, FailureResponse, QueryData>({
        queryKey: ['api', endpoint, filters, searchParams],
        refetchOnWindowFocus: false,
        keepPreviousData: true,
        retry: false,
        queryFn: () => fetchData<QueryData>(url),
    })

    return {
        ...result,
        isLoadingOrFetching: result.isLoading || result.isFetching,
    }
}

export async function fetchData<QueryData>(url: string): Promise<QueryData | FailureResponse> {
    // Prototype: serve sample data with a short delay so loading states still show
    if (url.startsWith('mock:')) {
        const endpoint = url.slice('mock:'.length).split('?')[0]
        await new Promise((resolve) => setTimeout(resolve, 300))

        return getSamplePayload(endpoint) as QueryData
    }

    const response = await fetch(url)

    /**
     * Got failure response (like no internet connection or 500 status from backend)
     *
     * 422 status code is ignored since it will be handled next
     * See more info here: https://tsmproducts.slack.com/archives/C067SJSDPJR/p1706717477429359
     */
    if (!response.ok && response.status !== 422) {
        return reject(response.statusText, [response.statusText])
    }

    try {
        const data = await response.json()

        /**
         * Backend returned a failure response, but response status is ok (status code is equal to 200)
         * So we can extract error messages from response data
         */
        if (isFailureApiResponse(data)) {
            return reject('Something went wrong', data.payload.errors ?? [])
        }

        return (data as ApiSuccessResponse<QueryData>).payload
    } catch (error) {
        /**
         * Try to handle all other errors
         * For example, if the JSON data could not be parsed
         */
        const message = (error as Error).message

        return reject(message, [message])
    }
}

const isFailureApiResponse = (data: ApiSuccessResponse<object> | ApiFailureResponse): data is ApiFailureResponse => {
    return data.payload && 'success' in data.payload && !data.payload.success
}

const reject = (message: string, errors: string[]) => {
    const failure: FailureResponse = {
        message,
        errors,
    }

    return Promise.reject<FailureResponse>(failure)
}
