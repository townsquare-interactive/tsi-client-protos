import { parseFilterDateRange } from '@/helpers/filters/filterDateRange'
import { isAllowedPeriod, parseFilters } from '@/helpers/filters/parseFilters'
import { FilterName, type Filters } from '@/helpers/filters/types'
import isEqual from '@/helpers/isEqual'
import { action, map, onMount, computed } from 'nanostores'
import { $searchParams, changeSearchParamsAction } from './searchParams'

const createFiltersStore = () => {
    return map<Filters>(parseFilters({}))
}

export const $appliedFilters = createFiltersStore()
export const $currentFilters = createFiltersStore()

/**
 * Actions
 */

// Sync currently selected and applied filters
export const applyFiltersAction = action($appliedFilters, 'applyFilters', () => {
    changeSearchParamsAction($currentFilters.get())
})

export const resetCurrentFiltersAction = action($currentFilters, 'resetCurrentFilters', (store) => {
    store.set($appliedFilters.get())
})

const $updateAllFilters = (filters: Filters) => {
    $appliedFilters.set(filters)
    $currentFilters.set(filters)
}

export const updateFilterAction = (filterName: FilterName, value: Filters[FilterName]) => {
    $currentFilters.setKey(filterName, value)
}

/**
 * Computed values
 */
export const $hasChanged = computed([$appliedFilters, $currentFilters], (appliedFilters, currentFilters) => {
    return !isEqual(appliedFilters, currentFilters)
})

export const $canApplyCurrentFilters = computed([$hasChanged, $currentFilters], (hasChanged, currentFilters) => {
    // If it is NOT a predefined period, then it is date range
    // In this case, we need to make sure that the start and end dates are specified
    if (!isAllowedPeriod(currentFilters[FilterName.Period])) {
        const [startDate, endDate] = parseFilterDateRange(currentFilters[FilterName.Period])

        return hasChanged && !!startDate && !!endDate
    }

    return hasChanged
})

onMount($appliedFilters, () => {
    return $searchParams.subscribe((params) => {
        const parsed = parseFilters(params)
        $updateAllFilters(parsed)
    })
})
