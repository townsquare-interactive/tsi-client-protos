import extractPageRankIndicatorType from './extractPageRankIndicatorType'

describe('extractPageRankIndicatorType', () => {
    it('no-change', () => {
        expect(extractPageRankIndicatorType(null, null)).toBe('no-change')
        expect(extractPageRankIndicatorType(5, 5)).toBe('no-change')
    })

    it('up', () => {
        expect(extractPageRankIndicatorType(100, 95)).toBe('up')
        expect(extractPageRankIndicatorType(50, 35)).toBe('up')
        expect(extractPageRankIndicatorType(null, 50)).toBe('up')
    })

    it('down', () => {
        expect(extractPageRankIndicatorType(95, 100)).toBe('down')
        expect(extractPageRankIndicatorType(35, 50)).toBe('down')
        expect(extractPageRankIndicatorType(50, null)).toBe('down')
    })
})
