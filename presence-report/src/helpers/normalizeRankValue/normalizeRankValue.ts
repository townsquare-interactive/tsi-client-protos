import normalizeNumber from '@/helpers/normalizers/normalizeNumber'
import type { PageRankValue } from '@/types/api'

const normalizeRankValue = (value: PageRankValue) => {
    if (typeof value !== 'number') {
        return null
    }

    if (value >= 100) {
        return null
    }

    return normalizeNumber(value)
}

export default normalizeRankValue
