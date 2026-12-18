import extractArrayEntities from './extractArrayEntities'

describe('extractArrayEntities', () => {
    it('should return empty array for not-array', () => {
        expect(extractArrayEntities(null)).toEqual([])
        expect(extractArrayEntities(undefined)).toEqual([])
        expect(extractArrayEntities(1)).toEqual([])
        expect(extractArrayEntities(NaN)).toEqual([])
        expect(extractArrayEntities({})).toEqual([])
        expect(extractArrayEntities(true)).toEqual([])
    })

    it('should return passed array', () => {
        const result = extractArrayEntities([1, 2, 3])

        expect(result).toEqual([1, 2, 3])
    })
})
