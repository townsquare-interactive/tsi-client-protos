import getAriaLabel from '../getAriaLabel'

describe('getAriaLabel', () => {
    it('should return `undefined` when `label` is `undefined`', () => {
        expect(getAriaLabel(undefined, 5)).toBeUndefined()
    })

    it('should return `undefined` when `label` is falsy type', () => {
        expect(getAriaLabel(null as unknown as undefined, 5)).toBeUndefined()
    })

    it('should return `undefined` when `label` is empty string', () => {
        expect(getAriaLabel('', 5)).toBeUndefined()
    })

    it('should return correct label', () => {
        expect(getAriaLabel('upcoming', 5)).toBe('The upcoming value is 5')
    })

    it('should return label in lower case', () => {
        expect(getAriaLabel('Upcoming', 5)).toBe('The upcoming value is 5')
    })
})
