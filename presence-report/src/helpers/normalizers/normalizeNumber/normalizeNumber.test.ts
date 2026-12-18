import normalizeNumber, { type NormalizeValue } from './normalizeNumber'

describe('normalizeNumber', () => {
    it('return N/A', () => {
        expect(normalizeNumber('N/A')).toBe('N/A')
    })

    it('return formatted number', () => {
        expect(normalizeNumber(1000)).toBe('1,000')
    })

    it('return 0 if we try to pass not number', () => {
        expect(normalizeNumber('hello world' as NormalizeValue)).toBe('0')
        expect(normalizeNumber(false as unknown as NormalizeValue)).toBe('0')
        expect(normalizeNumber(undefined as unknown as NormalizeValue)).toBe('0')
        expect(normalizeNumber(null as unknown as NormalizeValue)).toBe('0')
        expect(normalizeNumber({} as unknown as NormalizeValue)).toBe('0')
        expect(normalizeNumber(function () {} as unknown as NormalizeValue)).toBe('0')
    })
})
