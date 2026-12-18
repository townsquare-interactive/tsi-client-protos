import getAriaLabelByPattern from './getAriaLabelByPattern'

describe('getAriaLabelByPattern', () => {
    const pattern = 'The {label} value is 5'

    it('should return `undefined` when `label` is NOT specified', () => {
        expect(getAriaLabelByPattern(pattern)).toBeUndefined()
    })

    it('should return `undefined` when `label` is `undefined`', () => {
        expect(getAriaLabelByPattern(pattern, undefined)).toBeUndefined()
    })

    it('should return `undefined` when `label` is falsy type', () => {
        expect(getAriaLabelByPattern(pattern, null as unknown as undefined)).toBeUndefined()
    })

    it('should return `undefined` when `label` is empty string', () => {
        expect(getAriaLabelByPattern(pattern, '')).toBeUndefined()
    })

    it('should return correct aria label', () => {
        expect(getAriaLabelByPattern(pattern, 'something')).toBe('The something value is 5')
    })

    it('should return label in lower case', () => {
        expect(getAriaLabelByPattern(pattern, 'UnKnOwN')).toBe('The unknown value is 5')
    })
})
