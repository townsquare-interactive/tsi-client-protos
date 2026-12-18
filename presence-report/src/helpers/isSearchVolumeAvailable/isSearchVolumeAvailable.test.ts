import isSearchVolumeAvailable from './isSearchVolumeAvailable'

describe('isSearchVolumeAvailable', () => {
    it('returns false for null', () => {
        expect(isSearchVolumeAvailable(null)).toBe(false)
    })

    it('returns false for value === 0', () => {
        expect(isSearchVolumeAvailable(0)).toBe(false)
    })

    it('returns false for value < 0', () => {
        expect(isSearchVolumeAvailable(-1)).toBe(false)
        expect(isSearchVolumeAvailable(-100)).toBe(false)
    })

    it('returns true for value > 0', () => {
        expect(isSearchVolumeAvailable(1)).toBe(true)
        expect(isSearchVolumeAvailable(100)).toBe(true)
    })
})
