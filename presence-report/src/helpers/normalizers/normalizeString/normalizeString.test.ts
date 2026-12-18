import normalizeString from './normalizeString'

describe('normalizeString', () => {
    it('should return the fallback value (N/A) for non-string', () => {
        expect(normalizeString(null as unknown as string)).toBe('N/A')
        expect(normalizeString(undefined as unknown as string)).toBe('N/A')
        expect(normalizeString(0 as unknown as string)).toBe('N/A')
        expect(normalizeString({} as unknown as string)).toBe('N/A')
        expect(normalizeString(NaN as unknown as string)).toBe('N/A')
    })

    it('should return the custom fallback value for non-string', () => {
        const result = normalizeString(null as unknown as string, 'Custom Value')
        expect(result).toBe('Custom Value')
    })

    it('should return the passed string', () => {
        expect(normalizeString('hello world')).toBe('hello world')
    })
})
