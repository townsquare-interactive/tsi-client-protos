import splitArrayIntoChunks from './splitArrayIntoChunks'

describe('splitArrayIntoChunks', () => {
    describe('throw error', () => {
        it('if specified a negative number for "perChunk" arg', () => {
            const result = () => splitArrayIntoChunks([1, 2, 3], -5)

            expect(result).toThrowError('Passed incorrect value for the "perChunk" argument (allowed from 1, passed -5)')
        })

        it('if specified 0 for "perChunk" arg', () => {
            const result = () => splitArrayIntoChunks([1, 2, 3], 0)

            expect(result).toThrowError('Passed incorrect value for the "perChunk" argument (allowed from 1, passed 0)')
        })
    })

    it('should split into 1 array', () => {
        expect(splitArrayIntoChunks([1, 2, 3], 3)).toEqual([[1, 2, 3]])
    })

    it('should split into 3 arrays', () => {
        expect(splitArrayIntoChunks([1, 2, 3], 1)).toEqual([[1], [2], [3]])
    })

    it('should split into 2 arrays', () => {
        expect(splitArrayIntoChunks([1, 2, 3, 4, 5, 6], 3)).toEqual([
            [1, 2, 3],
            [4, 5, 6],
        ])
    })

    it('should split into 2 arrays with not-equal amount of elements', () => {
        expect(splitArrayIntoChunks([1, 2, 3, 4, 5], 3)).toEqual([
            [1, 2, 3],
            [4, 5],
        ])
    })
})
