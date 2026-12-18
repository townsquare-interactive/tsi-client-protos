import normalizeNumber, { type NormalizeValue } from '../normalizeNumber'

export default function normalizeToCompactNumber(value: NormalizeValue) {
    return normalizeNumber(value, {
        notation: 'compact',
        maximumFractionDigits: 2,
    })
}
