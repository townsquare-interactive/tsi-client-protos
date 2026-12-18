import type { ClientReportingGeo } from '../hooks/useGetLocalTargetingData/mock'

type GroupedGeoEntity = {
    city: string
    state: string
    clicks: number
    impressions: number
}

/**
 * Groups geo entities by unique city+state combinations and aggregates their metrics.
 * Sums impressions and geo_clicks for duplicate city+state pairs.
 */
export const groupGeoEntities = (geos: ClientReportingGeo[]): GroupedGeoEntity[] => {
    if (!Array.isArray(geos) || geos.length === 0) {
        return []
    }

    const groupedMap = new Map<string, GroupedGeoEntity>()

    for (const geo of geos) {
        const key = `${geo.city}-${geo.state}`

        // Create new entry for this city+state combination
        if (!groupedMap.has(key)) {
            groupedMap.set(key, {
                city: geo.city,
                state: geo.state,
                impressions: 0,
                clicks: 0,
            })
        }

        const entity = groupedMap.get(key)!

        // Aggregate metrics for duplicate city+state pairs
        entity.impressions += geo.impressions
        entity.clicks += geo.geo_clicks
    }

    return Array.from(groupedMap.values())
}
