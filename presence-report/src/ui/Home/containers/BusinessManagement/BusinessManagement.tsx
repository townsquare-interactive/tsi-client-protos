import ApiQueryState from '@/components/ApiQueryState'
import { mockedApiData } from '@/ui/Home/data/mockedApiData'
import { useApiQuery } from '@/hooks/useApiQuery'
import type { ApiData } from '@/types/api'
import LeadsAndSiteIteractions from '@/ui/Home/components/BusinessManagementCard/LeadsAndSiteIteractions'
import BookingsAndCommunication from '@/ui/Home/components/BusinessManagementCard/BookingsAndCommunication'

type ApiResponse = Pick<ApiData, 'businessManagement'>

export default function BusinessManagementContainer() {
    const result = useApiQuery<ApiResponse>('/reporting/overview/business-management')
    const data = result.data?.businessManagement ?? mockedApiData.businessManagement
    const error = result.error

    return (
        <div className="tw-space-y-6 md:tw-space-y-0 md:tw-grid md:tw-grid-cols-2 md:tw-mt-9 md:tw-shadow-md md:tw-rounded-lg">
            <ApiQueryState error={error} errorContainerClassName="md:tw-rounded-br-none md:!-tw-mt-6">
                <LeadsAndSiteIteractions data={data} />
            </ApiQueryState>

            <ApiQueryState error={error} containerClassName="md:tw-flex" errorContainerClassName="md:tw-rounded-bl-none md:tw-rounded-tl-none">
                <BookingsAndCommunication data={data} />
            </ApiQueryState>
        </div>
    )
}
