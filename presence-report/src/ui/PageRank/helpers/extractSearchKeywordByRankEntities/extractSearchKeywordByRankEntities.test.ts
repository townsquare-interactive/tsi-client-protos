import extractSearchKeywordByRankEntities from '../extractSearchKeywordByRankEntities'

describe('extractSearchKeywordByRankEntities', () => {
    it('should return entity', () => {
        const result = extractSearchKeywordByRankEntities([{ page: 1, phrase_count: 100, total_search_volume: 100 }])

        expect(result).toEqual([
            {
                page: '1',
                phrasesCount: 100,
                rank: '1-10',
                color: {
                    light: '#F69318',
                    dark: '#F69318',
                },
                searchVolume: 100,
            },
        ])
    })

    it('should return entities', () => {
        const result = extractSearchKeywordByRankEntities([
            { page: 1, phrase_count: 100, total_search_volume: 100 },
            { page: 2, phrase_count: 100, total_search_volume: 200 },
            { page: 3, phrase_count: 100, total_search_volume: null },
        ])

        expect(result).toEqual([
            {
                page: '1',
                phrasesCount: 100,
                rank: '1-10',
                color: {
                    light: '#F69318',
                    dark: '#F69318',
                },
                searchVolume: 100,
            },
            {
                page: '2',
                phrasesCount: 100,
                rank: '11-20',
                color: {
                    light: '#0F172A',
                    dark: 'rgb(var(--slate-100))',
                },
                searchVolume: 200,
            },
            {
                page: '3',
                phrasesCount: 100,
                rank: '21-30',
                color: {
                    light: '#06A1BC',
                    dark: '#06A1BC',
                },
                searchVolume: 0,
            },
        ])
    })

    it('should return entities sorted by page', () => {
        const result = extractSearchKeywordByRankEntities([
            { page: 2, phrase_count: 300, total_search_volume: 300 },
            { page: 4, phrase_count: 200, total_search_volume: 200 },
            { page: 1, phrase_count: 100, total_search_volume: 100 },
            { page: 6, phrase_count: 1000, total_search_volume: 1000 },
            { page: 5, phrase_count: 500, total_search_volume: 500 },
            { page: 3, phrase_count: 200, total_search_volume: 200 },
        ])

        expect(result).toEqual([
            {
                page: '1',
                phrasesCount: 100,
                rank: '1-10',
                color: {
                    light: '#F69318',
                    dark: '#F69318',
                },
                searchVolume: 100,
            },
            {
                page: '2',
                phrasesCount: 300,
                rank: '11-20',
                color: {
                    light: '#0F172A',
                    dark: 'rgb(var(--slate-100))',
                },
                searchVolume: 300,
            },
            {
                page: '3',
                phrasesCount: 200,
                rank: '21-30',
                color: {
                    light: '#06A1BC',
                    dark: '#06A1BC',
                },
                searchVolume: 200,
            },
            {
                page: '4',
                phrasesCount: 200,
                rank: '31-40',
                color: {
                    light: '#FCD34D',
                    dark: '#FCD34D',
                },
                searchVolume: 200,
            },
            {
                page: '5',
                phrasesCount: 500,
                rank: '41-50',
                color: {
                    light: '#5CC6D9',
                    dark: '#006A7D',
                },
                searchVolume: 500,
            },
            {
                page: '6+',
                phrasesCount: 1000,
                rank: '51+',
                color: {
                    light: '#94A3B8',
                    dark: 'rgb(var(--slate-600))',
                },
                searchVolume: 1000,
            },
        ])
    })

    it('should return the correct page rank and page from the 6 and etc pages', () => {
        const result = extractSearchKeywordByRankEntities([
            { page: 1, phrase_count: 100, total_search_volume: 100 },
            { page: 2, phrase_count: 100, total_search_volume: 100 },
            { page: 3, phrase_count: 100, total_search_volume: 100 },
            { page: 4, phrase_count: 100, total_search_volume: 100 },
            { page: 5, phrase_count: 100, total_search_volume: 100 },
            { page: 6, phrase_count: 100, total_search_volume: 100 },
        ])

        expect(result).toEqual([
            {
                page: '1',
                phrasesCount: 100,
                rank: '1-10',
                color: {
                    light: '#F69318',
                    dark: '#F69318',
                },
                searchVolume: 100,
            },
            {
                page: '2',
                phrasesCount: 100,
                rank: '11-20',
                color: {
                    light: '#0F172A',
                    dark: 'rgb(var(--slate-100))',
                },
                searchVolume: 100,
            },
            {
                page: '3',
                phrasesCount: 100,
                rank: '21-30',
                color: {
                    light: '#06A1BC',
                    dark: '#06A1BC',
                },
                searchVolume: 100,
            },
            {
                page: '4',
                phrasesCount: 100,
                rank: '31-40',
                color: {
                    light: '#FCD34D',
                    dark: '#FCD34D',
                },
                searchVolume: 100,
            },
            {
                page: '5',
                phrasesCount: 100,
                rank: '41-50',
                color: {
                    light: '#5CC6D9',
                    dark: '#006A7D',
                },
                searchVolume: 100,
            },
            {
                page: '6+',
                phrasesCount: 100,
                rank: '51+',
                color: {
                    light: '#94A3B8',
                    dark: 'rgb(var(--slate-600))',
                },
                searchVolume: 100,
            },
        ])
    })

    it('should return max 6 entities', () => {
        const result = extractSearchKeywordByRankEntities([
            { page: 1, phrase_count: 100, total_search_volume: 100 },
            { page: 2, phrase_count: 100, total_search_volume: 100 },
            { page: 3, phrase_count: 100, total_search_volume: 100 },
            { page: 4, phrase_count: 100, total_search_volume: 100 },
            { page: 5, phrase_count: 100, total_search_volume: 100 },
            { page: 6, phrase_count: 100, total_search_volume: 100 },
            { page: 7, phrase_count: 100, total_search_volume: 100 },
            { page: 8, phrase_count: 100, total_search_volume: 100 },
            { page: 9, phrase_count: 100, total_search_volume: 100 },
        ])

        expect(result).toHaveLength(6)
    })

    it('should return page 0 at the last position', () => {
        const result = extractSearchKeywordByRankEntities([
            { page: 0, phrase_count: 100, total_search_volume: 100 },
            { page: 1, phrase_count: 100, total_search_volume: 100 },
            { page: 2, phrase_count: 100, total_search_volume: 100 },
            { page: 3, phrase_count: 100, total_search_volume: 100 },
            { page: 4, phrase_count: 100, total_search_volume: 100 },
            { page: 5, phrase_count: 100, total_search_volume: 100 },
            { page: 6, phrase_count: 100, total_search_volume: 100 },
            { page: 7, phrase_count: 100, total_search_volume: 100 },
            { page: 8, phrase_count: 100, total_search_volume: 100 },
        ])

        expect(result).toEqual([
            {
                page: '1',
                phrasesCount: 100,
                rank: '1-10',
                color: {
                    light: '#F69318',
                    dark: '#F69318',
                },
                searchVolume: 100,
            },
            {
                page: '2',
                phrasesCount: 100,
                rank: '11-20',
                color: {
                    light: '#0F172A',
                    dark: 'rgb(var(--slate-100))',
                },
                searchVolume: 100,
            },
            {
                page: '3',
                phrasesCount: 100,
                rank: '21-30',
                color: {
                    light: '#06A1BC',
                    dark: '#06A1BC',
                },
                searchVolume: 100,
            },
            {
                page: '4',
                phrasesCount: 100,
                rank: '31-40',
                color: {
                    light: '#FCD34D',
                    dark: '#FCD34D',
                },
                searchVolume: 100,
            },
            {
                page: '5',
                phrasesCount: 100,
                rank: '41-50',
                color: {
                    light: '#5CC6D9',
                    dark: '#006A7D',
                },
                searchVolume: 100,
            },
            {
                page: '6+',
                phrasesCount: 300,
                rank: '51+',
                color: {
                    light: '#94A3B8',
                    dark: 'rgb(var(--slate-600))',
                },
                searchVolume: 300,
            },
            {
                page: 'None',
                phrasesCount: 100,
                rank: 'None',
                color: {
                    light: '#F0B801',
                    dark: '#F0B801',
                },
                searchVolume: 100,
            },
        ])
    })
})
