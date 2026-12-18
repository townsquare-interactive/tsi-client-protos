import hasProtocol from './hasProtocol'

describe('hasProtocol', () => {
    describe('should return true', () => {
        it('when "http://" is specified', () => {
            expect(hasProtocol('http://google.com')).toBe(true)
            expect(hasProtocol('http://www.google.com')).toBe(true)
        })

        it('when "https://" is specified', () => {
            expect(hasProtocol('https://google.com')).toBe(true)
            expect(hasProtocol('https://www.google.com')).toBe(true)
        })
    })

    describe('should return false', () => {
        it('when "http://" is NOT specified', () => {
            expect(hasProtocol('google.com')).toBe(false)
            expect(hasProtocol('www.google.com')).toBe(false)
        })

        it('when "https://" is NOT specified', () => {
            expect(hasProtocol('google.com')).toBe(false)
            expect(hasProtocol('www.google.com')).toBe(false)
        })
    })
})
