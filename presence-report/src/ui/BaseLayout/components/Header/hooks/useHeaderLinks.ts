import { useSearchParams } from '@/hooks/useSearchParams'
import { usePathname } from '@/providers/PathnameProvider'
import { checkShouldRenderPageRank } from '../helpers/checkShouldRenderPageRank'
import { useFeatures } from '@/stores/features'
import { useGlobalConfig } from '@/stores/globalConfig'
import { checkShouldRenderLocalTargeting } from '../helpers/checkShouldRenderLocalTargeting'
import { useServiceKeys } from '@/stores/serviceKeys'

type HeaderLinkEntity = {
    label: string
    href: string
    isActive: boolean
}

const HEADER_LINKS: HeaderLinkEntity[] = [
    // Prototype: AI Report is the new home page, Overview renamed to Campaign Analytics,
    // Keyword Analytics hidden from the nav (its page still works at /page-rank)
    { label: 'AI Report', href: '/', isActive: false },
    { label: 'Campaign Analytics', href: '/campaign-analytics', isActive: false },
    { label: 'Local Targeting', href: '/local-targeting', isActive: false },
]

export const useHeaderLinks = () => {
    const { getPagePath } = useSearchParams()
    const pathname = usePathname()
    const features = useFeatures()
    const config = useGlobalConfig()
    const serviceKeys = useServiceKeys()

    const links = HEADER_LINKS.filter((link) => {
        if (link.href === '/page-rank') {
            return checkShouldRenderPageRank(features, config)
        }

        if (link.href === '/local-targeting') {
            return checkShouldRenderLocalTargeting(features, serviceKeys)
        }

        return true
    })

    const updatedLinks: HeaderLinkEntity[] = links.map((entity) => {
        const href = getPagePath(entity.href)
        const isActive = pathname === entity.href

        return {
            ...entity,
            href,
            isActive,
        }
    })

    return updatedLinks
}
