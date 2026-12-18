import normalizeToCompactNumber from './normalizeToCompactNumber'

describe('normalizeToCompactNumber', () => {
    it('should NOT normalize `100`', () => {
        expect(normalizeToCompactNumber(100)).toBe('100')
    })

    it('should normalize `1000` to `1K`', () => {
        expect(normalizeToCompactNumber(1000)).toBe('1K')
    })

    it('should normalize `1250` to `1.25K`', () => {
        expect(normalizeToCompactNumber(1250)).toBe('1.25K')
    })

    it('should normalize `100000` to `100K`', () => {
        expect(normalizeToCompactNumber(100000)).toBe('100K')
    })

    it('should normalize `1000000` to `1M`', () => {
        expect(normalizeToCompactNumber(1000000)).toBe('1M')
    })

    it('should normalize `1500000` to `1.5M`', () => {
        expect(normalizeToCompactNumber(1500000)).toBe('1.5M')
    })

    it('should normalize `1000000000` to `1B`', () => {
        expect(normalizeToCompactNumber(1000000000)).toBe('1B')
    })
})
