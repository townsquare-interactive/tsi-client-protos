import type { Features } from '@/stores/features'
import type { ServiceKeys } from '@/stores/serviceKeys'

export const checkShouldRenderLocalTargeting = (features: Features, serviceKeys: ServiceKeys | null) => {
    return !!(features.enableLocalTargetingReporting && (serviceKeys ?? []).includes('T'))
}
