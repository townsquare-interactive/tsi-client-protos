import MobileMenu from './MobileMenu'
import DesktopLinks from './DesktopLinks'
import { withRootProvider } from '@/providers/RootProvider'
import { checkShouldRenderPageRank } from './helpers/checkShouldRenderPageRank'
import { checkShouldRenderLocalTargeting } from './helpers/checkShouldRenderLocalTargeting'
import { useFeatures } from '@/stores/features'
import { useGlobalConfig } from '@/stores/globalConfig'
import { useServiceKeys } from '@/stores/serviceKeys'

function Header() {
    const features = useFeatures()
    const config = useGlobalConfig()
    const serviceKeys = useServiceKeys()

    // Check if we should render the header component
    const shouldRenderPageRank = checkShouldRenderPageRank(features, config)
    const shouldRenderLocalTargeting = checkShouldRenderLocalTargeting(features, serviceKeys)
    // Prototype: always show the nav, since AI Report and Campaign Analytics are always there
    const shouldRenderHeader = true || shouldRenderPageRank || shouldRenderLocalTargeting

    if (!shouldRenderHeader) {
        return null
    }

    return (
        <>
            <div className="md:tw-hidden">
                <MobileMenu />
            </div>

            <DesktopLinks />
        </>
    )
}

export default withRootProvider(Header)
