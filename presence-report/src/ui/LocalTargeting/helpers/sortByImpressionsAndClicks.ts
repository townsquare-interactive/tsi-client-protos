type BaseEntity = {
    impressions: number
    clicks: number
}

export const sortByImpressionsAndClicks = <DataEntity extends BaseEntity>(data: DataEntity[]): DataEntity[] => {
    return [...data].sort((a, b) => {
        const diff = b.impressions - a.impressions

        if (diff !== 0) {
            return diff
        }

        // If impressions are equal, sort by clicks
        return b.clicks - a.clicks
    })
}
