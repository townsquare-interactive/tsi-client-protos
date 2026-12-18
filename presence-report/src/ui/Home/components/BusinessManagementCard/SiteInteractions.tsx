import type { ApiResponseBusinessManagment } from '@/types/api'
import FooterItemsContainer from './FooterItemsContainer'
import FooterItem from './FooterItem'

import { useFeatures } from '@/stores/features'

type SiteInteractionsProps = {
    data: ApiResponseBusinessManagment['siteInteractions']
}

export default function SiteInteractions(props: SiteInteractionsProps) {
    const { data } = props
    const features = useFeatures()

    return (
        <FooterItemsContainer title="Site Interactions">
            <FooterItem label="Form Entries" value={data.formEntriesSum} icon={'fa-memo-pad'} />
            <FooterItem label="Click To Call" value={features.enableGA4Components ? data.clicksToCallSum : 'N/A'} icon={'fa-mobile-screen-button'} />
            <FooterItem label="Navigate" value={features.enableGA4Components ? data.clicksToDirectionsSum : 'N/A'} icon={'fa-location-arrow'} />
        </FooterItemsContainer>
    )
}
