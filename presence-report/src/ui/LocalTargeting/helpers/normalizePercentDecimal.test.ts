import normalizePercentDecimal from './normalizePercentDecimal'
import type { NormalizeValue } from '@/helpers/normalizers/normalizeNumber'

describe('normalizePercentDecimal', () => {
    it('should truncate values instead of rounding', () => {
        // 0.001963 * 100 = 0.1963, truncates to 0.19%
        expect(normalizePercentDecimal(0.001963)).toBe('0.19%')

        // 0.001999 * 100 = 0.1999, truncates to 0.19%
        expect(normalizePercentDecimal(0.001999)).toBe('0.19%')

        // 0.1999 * 100 = 19.99, truncates to 19.99%
        expect(normalizePercentDecimal(0.1999)).toBe('19.99%')
    })

    it('should correctly format values with exactly 2 decimal places', () => {
        expect(normalizePercentDecimal(0.0019)).toBe('0.19%')
        expect(normalizePercentDecimal(0.005)).toBe('0.50%')
        expect(normalizePercentDecimal(0.1234)).toBe('12.34%')
    })

    it('should handle zero values', () => {
        expect(normalizePercentDecimal(0)).toBe('0.00%')
        expect(normalizePercentDecimal(0.0)).toBe('0.00%')
    })

    it('should handle small values correctly', () => {
        // Very small values should be truncated correctly
        expect(normalizePercentDecimal(0.0001)).toBe('0.01%')
        expect(normalizePercentDecimal(0.0009)).toBe('0.09%') // 0.0009 * 100 = 0.09
        expect(normalizePercentDecimal(0.00099)).toBe('0.09%') // 0.00099 * 100 = 0.099, truncates to 0.09%
    })

    it('should handle larger values', () => {
        expect(normalizePercentDecimal(0.1)).toBe('10.00%')
        expect(normalizePercentDecimal(0.5)).toBe('50.00%')
        expect(normalizePercentDecimal(1)).toBe('100.00%')
        expect(normalizePercentDecimal(1.5)).toBe('150.00%')
    })

    it('should handle edge cases with truncation', () => {
        // Values that would round up but are truncated
        expect(normalizePercentDecimal(0.00195)).toBe('0.19%') // 0.195 truncates to 0.19%
        expect(normalizePercentDecimal(0.00199)).toBe('0.19%') // 0.199 truncates to 0.19%
        expect(normalizePercentDecimal(0.1995)).toBe('19.95%') // 19.95 truncates to 19.95%
    })

    it('should return N/A for N/A input', () => {
        expect(normalizePercentDecimal('N/A')).toBe('N/A')
    })

    it('should return 0.00% for invalid inputs', () => {
        expect(normalizePercentDecimal('hello' as NormalizeValue)).toBe('0.00%')
        expect(normalizePercentDecimal(null as unknown as NormalizeValue)).toBe('0.00%')
        expect(normalizePercentDecimal(undefined as unknown as NormalizeValue)).toBe('0.00%')
    })

    it('should always return value with % symbol', () => {
        const result1 = normalizePercentDecimal(0.1)
        const result2 = normalizePercentDecimal(0.5)
        const result3 = normalizePercentDecimal(1)
        const result4 = normalizePercentDecimal(0)

        expect(result1).toContain('%')
        expect(result2).toContain('%')
        expect(result3).toContain('%')
        expect(result4).toContain('%')
    })

    it('should always format with exactly 2 decimal places', () => {
        const result1 = normalizePercentDecimal(0.1)
        const result2 = normalizePercentDecimal(0.123)
        const result3 = normalizePercentDecimal(0.1234)
        const result4 = normalizePercentDecimal(0.1)

        // Extract decimal part and check it has exactly 2 digits
        const getDecimalPart = (str: string) => {
            const match = str.match(/\.(\d+)%/)
            return match ? match[1] : null
        }

        expect(getDecimalPart(result1)?.length).toBe(2)
        expect(getDecimalPart(result2)?.length).toBe(2)
        expect(getDecimalPart(result3)?.length).toBe(2)
        expect(getDecimalPart(result4)?.length).toBe(2)
    })

    it('should handle very large numbers', () => {
        expect(normalizePercentDecimal(10)).toBe('1,000.00%')
        expect(normalizePercentDecimal(100)).toBe('10,000.00%')
        expect(normalizePercentDecimal(1000)).toBe('100,000.00%')
        expect(normalizePercentDecimal(123.456)).toBe('12,345.60%')
    })

    it('should handle numbers with many decimal places', () => {
        expect(normalizePercentDecimal(0.123456789)).toBe('12.34%') // 12.3456789 truncates to 12.34%
        expect(normalizePercentDecimal(0.987654321)).toBe('98.76%') // 98.7654321 truncates to 98.76%
        expect(normalizePercentDecimal(0.0000001)).toBe('0.00%')
    })

    it('should handle negative numbers', () => {
        expect(normalizePercentDecimal(-0.1)).toBe('-10.00%')
        expect(normalizePercentDecimal(-0.5)).toBe('-50.00%')
        expect(normalizePercentDecimal(-1)).toBe('-100.00%')
        expect(normalizePercentDecimal(-0.1234)).toBe('-12.34%')
    })

    it('should handle numbers between 0 and 1', () => {
        expect(normalizePercentDecimal(0.01)).toBe('1.00%')
        expect(normalizePercentDecimal(0.05)).toBe('5.00%')
        expect(normalizePercentDecimal(0.25)).toBe('25.00%')
        expect(normalizePercentDecimal(0.75)).toBe('75.00%')
        expect(normalizePercentDecimal(0.99)).toBe('99.00%')
    })

    it('should handle numbers greater than 1', () => {
        expect(normalizePercentDecimal(2)).toBe('200.00%')
        expect(normalizePercentDecimal(2.5)).toBe('250.00%')
        expect(normalizePercentDecimal(10)).toBe('1,000.00%')
        expect(normalizePercentDecimal(10.5)).toBe('1,050.00%')
    })

    it('should handle numbers with trailing zeros', () => {
        expect(normalizePercentDecimal(0.1)).toBe('10.00%')
        expect(normalizePercentDecimal(0.5)).toBe('50.00%')
        expect(normalizePercentDecimal(1.0)).toBe('100.00%')
    })

    it('should handle scientific notation inputs', () => {
        expect(normalizePercentDecimal(1e-2)).toBe('1.00%')
        expect(normalizePercentDecimal(1e-1)).toBe('10.00%')
        expect(normalizePercentDecimal(1)).toBe('100.00%')
    })

    it('should handle boolean values as invalid input', () => {
        expect(normalizePercentDecimal(true as unknown as NormalizeValue)).toBe('0.00%')
        expect(normalizePercentDecimal(false as unknown as NormalizeValue)).toBe('0.00%')
    })

    it('should handle object and array inputs as invalid', () => {
        expect(normalizePercentDecimal({} as unknown as NormalizeValue)).toBe('0.00%')
        expect(normalizePercentDecimal([] as unknown as NormalizeValue)).toBe('0.00%')
        expect(normalizePercentDecimal([1, 2, 3] as unknown as NormalizeValue)).toBe('0.00%')
    })

    it('should handle function inputs as invalid', () => {
        expect(normalizePercentDecimal((() => {}) as unknown as NormalizeValue)).toBe('0.00%')
        expect(normalizePercentDecimal(function () {} as unknown as NormalizeValue)).toBe('0.00%')
    })
})
