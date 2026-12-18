import normalizeNumber, { type NormalizeValue } from '../normalizeNumber'

const normalizePercent = (value: NormalizeValue) => {
    return normalizeNumber(value, {
        style: 'percent',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    })
}

export default normalizePercent
