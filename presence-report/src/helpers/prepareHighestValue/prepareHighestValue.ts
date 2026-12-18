import type { PageRankHighestDataEntity } from '@/types/api'
import extractPageRankIndicatorType from '../extractPageRankIndicatorType'
import type { IndicatorType } from '@/components/Indicator'
import normalizeString from '../normalizers/normalizeString'
import isNumber from '../isNumber'

const prepareHighestValue = (data: PageRankHighestDataEntity | null) => {
    if (!data) {
        return {
            title: 'N/A',
            searchesCount: 0,
            places: {
                value: 0,
                change: 'no-change' as IndicatorType,
            },
        }
    }

    return {
        title: normalizeString(data.search_term),
        searchesCount: data.current_position,
        places: {
            value: isNumber(data.change_difference) ? Math.abs(data.change_difference) : 0,
            change: extractPageRankIndicatorType(data.initial_position, data.current_position),
        },
    }
}

export default prepareHighestValue
