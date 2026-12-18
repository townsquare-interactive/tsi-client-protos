import type { ClientReportingGeo } from '../hooks/useGetLocalTargetingData/mock'
import { filterEntitiesWithinInterval } from './filterEntitiesWithinInterval'
import { groupGeoEntities } from './groupGeoEntities'
import { sortByImpressionsAndClicks } from './sortByImpressionsAndClicks'

type TopGeoResult = {
    title: string
    impressions: number | 'N/A'
    clicks: number | 'N/A'
}

const FALLBACK_RESULT: TopGeoResult = {
    title: 'N/A',
    impressions: 'N/A',
    clicks: 'N/A',
}

/**
 * Finds the top performing geo location based on the highest number of impressions.
 * Uses clicks as a tiebreaker when impressions are equal.
 */
export const getTopGeo = (geos: ClientReportingGeo[] | undefined): TopGeoResult => {
    // Handle edge cases
    if (!Array.isArray(geos) || geos.length === 0) {
        return FALLBACK_RESULT
    }

    const filteredGeos = filterEntitiesWithinInterval(geos, '30d')
    const entities = groupGeoEntities(filteredGeos)
    const sorted = sortByImpressionsAndClicks(entities)
    const topGeo = sorted[0]

    // Return N/A if no entities remain after filtering
    if (!topGeo) {
        return FALLBACK_RESULT
    }

    return {
        title: `${topGeo.city}, ${topGeo.state}`,
        impressions: topGeo.impressions,
        clicks: topGeo.clicks,
    }
}
