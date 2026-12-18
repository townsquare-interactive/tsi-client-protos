import { render, screen } from '@/test/test-utils'
import LeadsAndSiteIteractions, { type LeadsAndSiteIteractionsProps } from './LeadsAndSiteIteractions'
import type { ApiResponseBusinessManagment } from '@/types/api'

describe('BusinessManagementCard', () => {
    it('should render Site Iteractions entities', () => {
        render(<LeadsAndSiteIteractions {...defaultProps} />)

        expect(screen.getByLabelText('The form entries value is 10')).toBeDefined()
        expect(screen.getByLabelText('The click to call value is 11')).toBeDefined()
        expect(screen.getByLabelText('The navigate value is 12')).toBeDefined()
    })

    describe('Lead Count', () => {
        it('should render total count label', () => {
            render(<LeadsAndSiteIteractions {...defaultProps} />)

            const label = 'The lead count by period value is 100'
            expect(screen.getByLabelText(label)).toBeDefined()
        })

        it('should render lifetime count label', () => {
            render(<LeadsAndSiteIteractions {...defaultProps} />)

            const label = 'The lifetime lead count value is 200'
            expect(screen.getByLabelText(label)).toBeDefined()
        })

        it.skip('should render increased indicator type label', () => {
            render(<LeadsAndSiteIteractions {...defaultProps} />)

            const label = 'The lead count by period value has increased'
            expect(screen.getByLabelText(label)).toBeDefined()
        })

        it.skip('should render decreased indicator type label', () => {
            render(
                <LeadsAndSiteIteractions
                    {...defaultProps}
                    data={{
                        ...data,
                        leads: { ...data.leads, periodChange: 0 },
                    }}
                />
            )

            const label = 'The lead count by period value has decreased'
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

const defaultProps: LeadsAndSiteIteractionsProps = {
    data,
}
