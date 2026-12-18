import normalizeRating from './normalizeRating'

describe('normalizeRating', () => {
    describe('errors', () => {
        it('should throw error if value less than 0', () => {
            const result = () => normalizeRating(-1)

            expect(result).toThrowError('The range from 0 to 5 is only supported')
        })

        it('should throw error if value greater than 5', () => {
            const result = () => normalizeRating(6)

            expect(result).toThrowError('The range from 0 to 5 is only supported')
        })
    })

    it('should correctly normalize values', () => {
        expect(normalizeRating(0)).toBe('0.00')
        expect(normalizeRating(0.5)).toBe('0.50')
        expect(normalizeRating(1)).toBe('1.00')
        expect(normalizeRating(4.55)).toBe('4.55')
        expect(normalizeRating(4.5)).toBe('4.50')
        expect(normalizeRating(5)).toBe('5.00')
    })

    it('should correctly rounde values', () => {
        expect(normalizeRating(0.49)).toBe('0.49')
        expect(normalizeRating(0.495)).toBe('0.50')
        expect(normalizeRating(0.4999)).toBe('0.50')
        expect(normalizeRating(4.554)).toBe('4.55')
        expect(normalizeRating(4.555)).toBe('4.56')
    })

    it('should return 3 fraction digits', () => {
        expect(normalizeRating(0, 3)).toBe('0.000')
        expect(normalizeRating(0.5, 3)).toBe('0.500')
        expect(normalizeRating(5, 3)).toBe('5.000')
    })
})
