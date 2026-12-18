import normalizeCurrency from './normalizeCurrency'

describe('normalizeCurrency', () => {
    it('should correctly normalize values', () => {
        expect(normalizeCurrency(1)).toBe('$1')
        expect(normalizeCurrency(10)).toBe('$10')
        expect(normalizeCurrency(100)).toBe('$100')
        expect(normalizeCurrency(1000)).toBe('$1,000')
        expect(normalizeCurrency(10000)).toBe('$10,000')
        expect(normalizeCurrency(100000)).toBe('$100,000')
        expect(normalizeCurrency(1000000)).toBe('$1,000,000')
    })

    it('should correctly rounde values', () => {
        expect(normalizeCurrency(0.4)).toBe('$0')
        expect(normalizeCurrency(0.49)).toBe('$0')
        expect(normalizeCurrency(0.5)).toBe('$1')

        expect(normalizeCurrency(1.4)).toBe('$1')
        expect(normalizeCurrency(1.49)).toBe('$1')
        expect(normalizeCurrency(1.5)).toBe('$2')

        expect(normalizeCurrency(10.4)).toBe('$10')
        expect(normalizeCurrency(10.49)).toBe('$10')
        expect(normalizeCurrency(10.5)).toBe('$11')

        expect(normalizeCurrency(100.4)).toBe('$100')
        expect(normalizeCurrency(100.49)).toBe('$100')
        expect(normalizeCurrency(100.5)).toBe('$101')

        expect(normalizeCurrency(1000.4)).toBe('$1,000')
        expect(normalizeCurrency(1000.49)).toBe('$1,000')
        expect(normalizeCurrency(1000.5)).toBe('$1,001')

        expect(normalizeCurrency(10000.4)).toBe('$10,000')
        expect(normalizeCurrency(10000.49)).toBe('$10,000')
        expect(normalizeCurrency(10000.5)).toBe('$10,001')
    })
})
