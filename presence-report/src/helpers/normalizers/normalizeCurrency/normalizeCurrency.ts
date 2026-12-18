import normalizeNumber, { type NormalizeValue } from '../normalizeNumber'

const normalizeCurrency = (value: NormalizeValue) => {
    return normalizeNumber(value, {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    })
}

export default normalizeCurrency
