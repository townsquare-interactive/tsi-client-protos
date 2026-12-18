import normalizeNumber, { type NormalizeValue } from '../normalizeNumber'

// Format number to always show `n` (by default 2) decimal places (like `4.5` => `4.50` or `5` => `5.00`)
const normalizeRating = (value: NormalizeValue, fractionDigits: number = 2) => {
    if (typeof value === 'number' && (value < 0 || value > 5)) {
        throw new Error('The range from 0 to 5 is only supported')
    }

    return normalizeNumber(value, { minimumFractionDigits: fractionDigits, maximumFractionDigits: fractionDigits })
}

export default normalizeRating
