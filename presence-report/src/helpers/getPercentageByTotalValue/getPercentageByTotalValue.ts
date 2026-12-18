import isNumber from '../isNumber'

const getPercentageByTotalValue = (partialValue: number | unknown, totalValue: number | unknown) => {
    if (!isNumber(partialValue) || !isNumber(totalValue)) {
        return 0
    }

    return (100 * (partialValue as number)) / (totalValue as number)
}

export default getPercentageByTotalValue
