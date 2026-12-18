import type { PageRankHighestDataEntity } from '@/types/api'
import prepareHighestValue from './prepareHighestValue'

describe('prepareHighestValue', () => {
    it('should return mocked data if data is not correct', () => {
        const result = prepareHighestValue(null as unknown as PageRankHighestDataEntity)
        expect(result).toEqual({
            title: 'N/A',
            searchesCount: 0,
            places: {
                value: 0,
                change: 'no-change',
            },
        })
    })

    it('should return mocked data if data is not correct', () => {
        const result = prepareHighestValue({
            title: 'Title',
            search_term: 'Search Term',
            initial_position: 1,
            current_position: 5,
            change_difference: 4,
        })

        expect(result).toEqual({
            title: 'Search Term',
            searchesCount: 5,
            places: {
                value: 4,
                change: 'down',
            },
        })
    })
})
