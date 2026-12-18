import getApiUrl from './getApiUrl'

describe('getApiUrl', () => {
    it('should return correct api url for s5', () => {
        const result = getApiUrl('s5')
        expect(result).toBe('https://staging005.townsquareinteractive.com/laravel/api/v2/public')
    })

    it('should return correct api url for s7', () => {
        const result = getApiUrl('s7')
        expect(result).toBe('https://staging7.townsquareinteractive.com/laravel/api/v2/public')
    })

    it('should return correct api url for prod', () => {
        const result = getApiUrl('prod')
        expect(result).toBe('https://production.townsquareinteractive.com/laravel/api/v2/public')
    })

    it('should throw error for other envs', () => {
        const result = () => getApiUrl('unknown')

        expect(result).toThrow('Unable to get api url for the "unknown"')
    })
})
