import { useServiceKeys } from '@/stores/serviceKeys'
import extractArrayEntities from '@/helpers/extractArrayEntities'

// See this ticket: https://townsquare-interactive.atlassian.net/browse/TI-5430
export const useCanRenderKeywordRankings = (data: unknown) => {
    const serviceKeys = useServiceKeys()
    const arr = extractArrayEntities(data)

    return serviceKeys.includes('O') || arr.length > 0
}
