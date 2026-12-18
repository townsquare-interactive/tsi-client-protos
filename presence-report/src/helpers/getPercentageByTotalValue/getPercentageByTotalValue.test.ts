import getPercentageByTotalValue from './getPercentageByTotalValue'

describe('getPercentageByTotalValue', () => {
    it('should return 0%', () => {
        expect(getPercentageByTotalValue(0, 100)).toBe(0)
    })

    it('should return 0% if the partialValue or/and totalValue are NOT numbers', () => {
        expect(getPercentageByTotalValue(undefined as unknown as number, 100)).toBe(0)
        expect(getPercentageByTotalValue(0.5, undefined as unknown as number)).toBe(0)
        expect(getPercentageByTotalValue(undefined as unknown as number, undefined as unknown as number)).toBe(0)
    })

    it('should return 0.5%', () => {
        expect(getPercentageByTotalValue(0.5, 100)).toBe(0.5)
    })

    it('should return 30%', () => {
        expect(getPercentageByTotalValue(30, 100)).toBe(30)
    })

    it('should return 55.5%', () => {
        expect(getPercentageByTotalValue(555, 1000)).toBe(55.5)
    })

    it('should return 100%', () => {
        expect(getPercentageByTotalValue(100, 100)).toBe(100)
    })

    it('should return 150%', () => {
        expect(getPercentageByTotalValue(150, 100)).toBe(150)
    })
})
