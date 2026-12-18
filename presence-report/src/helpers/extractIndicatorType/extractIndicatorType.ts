import type { IndicatorType } from '@/components/Indicator'

const extractIndicatorType = (change: number): IndicatorType => {
    if (change === 1) {
        return 'up'
    }

    if (change === 0) {
        return 'down'
    }

    return 'no-change'
}

export default extractIndicatorType
