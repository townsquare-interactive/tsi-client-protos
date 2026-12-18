import { getRatingStars } from './getRatingStars'

describe('getRatingStars', () => {
    it('should return an array of 5 elements', () => {
        expect(getRatingStars()).toHaveLength(5)
    })

    it('should return values from 1 to 5', () => {
        const result = getRatingStars()

        expect(result[0]).toBe(1)
        expect(result[1]).toBe(2)
        expect(result[2]).toBe(3)
        expect(result[3]).toBe(4)
        expect(result[4]).toBe(5)
    })
})
