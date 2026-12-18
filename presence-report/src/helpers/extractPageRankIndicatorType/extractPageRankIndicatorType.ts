import type { IndicatorType } from '@/components/Indicator'

const extractPageRankIndicatorType = (initial: number | null, current: number | null): IndicatorType => {
    if (initial === current) {
        return 'no-change'
    }

    // from zero positions to some positions (get positions)
    if (initial === null && typeof current === 'number') {
        return 'up'
    }

    // from some positions to zero positions (lose positions)
    if (current === null && typeof initial === 'number') {
        return 'down'
    }

    if ((current as number) < (initial as number)) {
        return 'up'
    }

    return 'down'
}

export default extractPageRankIndicatorType
