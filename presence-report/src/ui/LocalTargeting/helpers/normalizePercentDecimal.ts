import normalizeNumber, { type NormalizeValue } from '@/helpers/normalizers/normalizeNumber'

const normalizePercentDecimal = (value: NormalizeValue) => {
    return normalizeNumber(value, {
        style: 'percent',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
        roundingMode: 'trunc',
    })
}

export default normalizePercentDecimal
