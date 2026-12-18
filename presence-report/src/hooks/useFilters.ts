import { useStore } from '@nanostores/react'
import {
    $currentFilters,
    $appliedFilters,
    applyFiltersAction,
    resetCurrentFiltersAction,
    $hasChanged,
    $canApplyCurrentFilters,
    updateFilterAction,
} from '@/stores/filters'

export const useFilters = () => {
    const appliedFilters = useStore($appliedFilters)
    const currentFilters = useStore($currentFilters)
    const hasChanged = useStore($hasChanged)
    const canApplyCurrentFilters = useStore($canApplyCurrentFilters)

    return {
        appliedFilters,
        currentFilters,
        hasChanged,
        canApplyCurrentFilters,
        updateFilter: updateFilterAction,
        applyFilters: applyFiltersAction,
        resetCurrentFilters: resetCurrentFiltersAction,
    }
}
