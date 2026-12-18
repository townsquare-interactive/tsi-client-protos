import parseServiceKeys from './parseServiceKeys'

describe('parseServiceKeys', () => {
    it('should parse and return service keys as array', () => {
        expect(parseServiceKeys('WOYV')).toEqual(['W', 'O', 'Y', 'V'])
    })

    it('should transform to uppercase', () => {
        expect(parseServiceKeys('woyv')).toEqual(['W', 'O', 'Y', 'V'])
    })

    it('should return null if the passed is NOT string', () => {
        expect(parseServiceKeys(1 as unknown as string)).toBeNull()
        expect(parseServiceKeys(true as unknown as string)).toBeNull()
        expect(parseServiceKeys(false as unknown as string)).toBeNull()
        expect(parseServiceKeys({} as unknown as string)).toBeNull()
        expect(parseServiceKeys(function () {} as unknown as string)).toBeNull()
    })

    it('should return null if the value is empty string', () => {
        expect(parseServiceKeys('')).toBeNull()
    })
})
