import { render, screen } from '@/test/test-utils'
import BookingsAndCommunication, { type BookingsAndCommunicationProps } from './BookingsAndCommunication'
import type { ApiResponseBusinessManagment } from '@/types/api'

describe('BookingsAndCommunication', () => {
    it('should render Appointments entities', () => {
        render(<BookingsAndCommunication {...defaultProps} />)

        expect(screen.getByLabelText('The upcoming value is 13')).toBeDefined()
        expect(screen.getByLabelText('The completed value is 14')).toBeDefined()
        expect(screen.getByLabelText('The conversations value is 15')).toBeDefined()
    })

    describe('Bookings & Communication', () => {
        it('should render value', () => {
            render(<BookingsAndCommunication {...defaultProps} />)

            const label = 'The bookings & communication value is 300'
            expect(screen.getByLabelText(label)).toBeDefined()
        })

        it.skip('should render increased indicator type label', () => {
            render(<BookingsAndCommunication {...defaultProps} />)

            const label = 'The bookings & communication value has increased'
            expect(screen.getByLabelText(label)).toBeDefined()
        })

        it.skip('should render decreased indicator type label', () => {
            render(
                <BookingsAndCommunication
                    {...defaultProps}
                    data={{
                        ...data,
                        bookingsCommunication: {
                            ...data.bookingsCommunication,
                            periodChange: 0,
                        },
                    }}
                />
            )

            const label = 'The bookings & communication value has decreased'
            expect(screen.getByLabelText(label)).toBeDefined()
        })
    })
})

const data: ApiResponseBusinessManagment = {
    leads: {
        countByPeriod: 100,
        lifetimeTotal: 200,
        periodChange: 1,
    },
    bookingsCommunication: {
        countByPeriod: 300,
        periodChange: 1,
    },
    siteInteractions: {
        formEntriesSum: 10,
        clicksToCallSum: 11,
        clicksToDirectionsSum: 12,
    },
    appointments: {
        upcomingSum: 13,
        completedSum: 14,
        conversationsSum: 15,
    },
}

const defaultProps: BookingsAndCommunicationProps = {
    data,
}
