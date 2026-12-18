import normalizePercent from './normalizePercent'

describe('normalizePercent', () => {
    it('should correctly normalize values', () => {
        expect(normalizePercent(0)).toBe('0%')
        expect(normalizePercent(0.01)).toBe('1%')
        expect(normalizePercent(0.1)).toBe('10%')
        expect(normalizePercent(0.5)).toBe('50%')
        expect(normalizePercent(1)).toBe('100%')
        expect(normalizePercent(1.5)).toBe('150%')
        expect(normalizePercent(10)).toBe('1,000%')
        expect(normalizePercent(10.5)).toBe('1,050%')
        expect(normalizePercent(100)).toBe('10,000%')
        expect(normalizePercent(105)).toBe('10,500%')
        expect(normalizePercent(105.5)).toBe('10,550%')
    })

    it('should correctly rounde values', () => {
        expect(normalizePercent(0.0049)).toBe('0%')
        expect(normalizePercent(0.005)).toBe('1%')
        expect(normalizePercent(0.009)).toBe('1%')
        expect(normalizePercent(0.49999)).toBe('50%')
        expect(normalizePercent(0.55)).toBe('55%')
        expect(normalizePercent(1.01)).toBe('101%')
        expect(normalizePercent(1.1)).toBe('110%')
    })
})
