import type { ApiResponseBusinessManagment } from '@/types/api'
import Leads from './Leads'
import Card from '@/components/Card'
import SiteInteractions from './SiteInteractions'

export type LeadsAndSiteIteractionsProps = {
    data: ApiResponseBusinessManagment
}

export default function LeadsAndSiteIteractions(props: LeadsAndSiteIteractionsProps) {
    const { data } = props

    return (
        <Card.Container className="md:tw-shadow-none">
            <Leads data={data.leads} />

            <Card.Footer className="!tw-p-0 md:tw-rounded-br-none md:tw-border-r md:tw-border-slate-200 dark:md:tw-border-slate-800">
                <SiteInteractions data={data.siteInteractions} />
            </Card.Footer>
        </Card.Container>
    )
}
