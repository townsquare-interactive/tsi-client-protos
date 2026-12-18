import type { ApiResponseBusinessManagment } from '@/types/api'
import FooterItemsContainer from './FooterItemsContainer'
import FooterItem from './FooterItem'

export default function Appointments(props: { data: ApiResponseBusinessManagment['appointments'] }) {
    const { data } = props

    return (
        <FooterItemsContainer title="Appointments">
            <FooterItem label="Upcoming" value={data.upcomingSum} icon={'fa-calendar-day'} />
            <FooterItem label="Completed" value={data.completedSum} icon={'fa-calendar-check'} />
            <FooterItem label="Conversations" value={data.conversationsSum} icon={'fa-message-dots'} />
        </FooterItemsContainer>
    )
}
