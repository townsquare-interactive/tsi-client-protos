import { defaultFilterState } from '@/helpers/filters/parseFilters'
import { FilterName } from '@/helpers/filters/types'
import { requiredParamKeys } from '@/helpers/validateRequiredParams/validateRequiredParams'
import { $appliedFilters } from '@/stores/filters'
import { $searchParams, changeSearchParamsAction } from '@/stores/searchParams'
import { useStore } from '@nanostores/react'

export const useSearchParams = () => {
    const searchParams = useStore($searchParams)
    const appliedFilters = useStore($appliedFilters)

    const parseRequiredParams = (params: Record<string, string>) => {
        const parsed: Record<string, string> = {}

        Object.entries(params).forEach(([name, value]) => {
            if (requiredParamKeys.includes(name)) {
                parsed[name] = value
            }
        })

        return parsed
    }

    const getPagePath = (path: string, params: Record<string, string> = {}, keepAppliedFilters: boolean = false) => {
        if (keepAppliedFilters) {
            params = {
                ...appliedFilters,
                ...params,
            }
        }

        const updatedSearchParams = new URLSearchParams({
            ...parseRequiredParams(searchParams),

            // 🚨 We need to restore the original default value 🚨
            [FilterName.Period]: defaultFilterState[FilterName.Period],

            ...params,
        })

        return `${path}?${updatedSearchParams}`
    }

    return {
        searchParams,
        getPagePath,
        changeSearchParams: changeSearchParamsAction,
    }
}
