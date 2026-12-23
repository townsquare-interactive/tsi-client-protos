import Card from '@/components/Card'
import normalizeNumber from '@/helpers/normalizers/normalizeNumber'
import extractIndicatorType from '@/helpers/extractIndicatorType'
import type { ApiResponseBusinessManagment } from '@/types/api'
import Appointments from './Appointments'
import StatsIndicator from '../StatsIndicator'

export type BookingsAndCommunicationProps = {
    data: ApiResponseBusinessManagment
}

export default function BookingsAndCommunication(props: BookingsAndCommunicationProps) {
    const { data } = props

    return (
        // Prototype: see-through like the Local Targeting summary. The gradient sits on the top part only, with no solid card color behind it
        <Card.Container className="!tw-bg-transparent md:tw-flex-1 md:tw-rounded-tl-none md:tw-shadow-none">
            <div className="bg-gradient tw-rounded-t-lg md:tw-rounded-tl-none tw-p-6 md:tw-p-8 tw-flex tw-flex-1 tw-flex-col md:tw-flex-row tw-justify-between md:tw-items-center tw-gap-2 md:tw-gap-4">
                <p className="tw-text-slate-600 dark:tw-text-slate-300 tw-text-base xl:tw-text-lg tw-font-semibold tw-text-ellipsis tw-overflow-hidden">
                    Bookings & Communication
                </p>

                <StatsIndicator
                    value={normalizeNumber(data.bookingsCommunication.countByPeriod)}
                    type={extractIndicatorType(data.bookingsCommunication.periodChange)}
                    className="!tw-justify-between tw-basis-1/3 !tw-bg-white dark:!tw-bg-slate-900"
                    ariaEntityLabel="Bookings & Communication"
                />
            </div>

            <Card.Footer className="!tw-p-0 md:tw-rounded-bl-none">
                <Appointments data={data.appointments} />
            </Card.Footer>
        </Card.Container>
    )
}
