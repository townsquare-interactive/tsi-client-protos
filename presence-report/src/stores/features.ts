import { useStore } from '@nanostores/react'
import { map } from 'nanostores'

export type Features = {
    enableBrightLocalComponents: boolean
    enableNewBrightLocalRankingAPI: boolean
    enableVcitaComponents: boolean
    enableGA4Components: boolean
    enableUberallComponents: boolean
    enableBrightlocalMsvRequest: boolean // BACKEND
    enableBrightlocalMsvRequestFE: boolean // FRONTEND
    enableSERPResultsReporting: boolean
    enableLocalTargetingReporting: boolean
    enableCrdFeatureFlag: boolean
}

const defaultFeaturesState: Features = {
    enableBrightLocalComponents: true,
    enableNewBrightLocalRankingAPI: false,
    enableVcitaComponents: true,
    enableGA4Components: true,
    enableUberallComponents: true,
    enableBrightlocalMsvRequest: false,
    enableBrightlocalMsvRequestFE: false,
    enableSERPResultsReporting: false,
    enableLocalTargetingReporting: false,
    enableCrdFeatureFlag: false,
}

export const $features = map(defaultFeaturesState)

export const useFeatures = () => {
    return useStore($features)
}
