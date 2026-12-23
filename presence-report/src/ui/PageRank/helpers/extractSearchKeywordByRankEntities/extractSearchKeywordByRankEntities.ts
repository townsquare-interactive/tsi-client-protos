import type { PageRankApiData, PageRankSearchKeywordByRank } from '@/types/api'
import type { SearchKeywordByRankSegmentEntity } from '../../components/SearchKeywordByRank/components/Segments'
import extractArrayEntities from '@/helpers/extractArrayEntities'

type Color = SearchKeywordByRankSegmentEntity['color']

const colors: Color[] = [
    {
        light: '#F69318',
        dark: '#F69318',
    },
    {
        light: '#0F172A',
        dark: 'rgb(var(--slate-100))',
    },
    {
        light: '#06A1BC',
        dark: '#06A1BC',
    },
    {
        light: '#FCD34D',
        dark: '#FCD34D',
    },
    {
        light: '#5CC6D9',
        dark: '#006A7D',
    },
    {
        light: '#94A3B8',
        dark: 'rgb(var(--slate-600))',
    },
    {
        light: '#F0B801',
        dark: '#F0B801',
    },
]
const maxPage = 6

const extractPageRankByPage = (page: number) => {
    const endRankValue = page * 10
    const startRankValue = endRankValue - 9

    if (page >= maxPage) {
        return `${startRankValue}+`
    }

    return `${startRankValue}-${endRankValue}`
}

const extractPage = (page: number) => {
    if (page >= maxPage) {
        return `${maxPage}+`
    }

    return `${page}`
}

const prepareEntities = (entities: PageRankSearchKeywordByRank[]) => {
    const grouppedByPage = entities.reduce(
        (acc, current) => {
            let page = current.page

            if (current.page > maxPage) {
                page = maxPage
            }

            if (!acc[page]) {
                acc[page] = {
                    page,
                    count: 0,
                    searchVolume: 0,
                }
            }

            acc[page].count += current.phrase_count
            acc[page].searchVolume += current.total_search_volume ?? 0

            return acc
        },
        {} as Record<
            string,
            {
                page: number
                count: number
                searchVolume: number
            }
        >
    )

    const output = Object.values(grouppedByPage)
    const sortedByPage = output.sort((a, b) => a.page - b.page)

    return sortedByPage
}

const extractSearchKeywordByRankEntities = (data: PageRankApiData['searchKeywordByRank']): SearchKeywordByRankSegmentEntity[] => {
    const arr = extractArrayEntities<PageRankSearchKeywordByRank>(data)
    let rawEntities = prepareEntities(arr)

    // If we have "Not Ranked" entity, place it in the last position
    if (rawEntities[0]?.page === 0) {
        const [first, ...other] = rawEntities
        rawEntities = [...other, first]
    }

    const entities: SearchKeywordByRankSegmentEntity[] = rawEntities.map((entity, index) => {
        const color = colors[index]

        if (entity.page === 0) {
            return {
                color,
                phrasesCount: entity.count,
                page: 'None',
                rank: 'None',
                searchVolume: entity.searchVolume,
            }
        }

        return {
            color,
            phrasesCount: entity.count,
            page: extractPage(entity.page),
            rank: extractPageRankByPage(entity.page),
            searchVolume: entity.searchVolume,
        }
    })

    return entities
}

export default extractSearchKeywordByRankEntities
