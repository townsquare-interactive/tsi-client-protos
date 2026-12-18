import { sortByImpressionsAndClicks } from './sortByImpressionsAndClicks'

type BaseEntity = {
    impressions: number
    clicks: number
}

export const prepareImpressionEntities = <DataEntity extends BaseEntity>(data: DataEntity[]): DataEntity[] => {
    const filled = data.filter((item) => item.impressions > 0)
    const sorted = sortByImpressionsAndClicks(filled)

    return sorted
}
