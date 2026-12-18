import { render, screen } from '@/test/test-utils'
import type { MarketingCardProps } from './MarketingCard'
import MarketingCard from './MarketingCard'
import type { ApiMarketing } from '@/types/api'

describe('MarketingCard', () => {
    it('should render campaign name', () => {
        render(<MarketingCard {...defaultProps} />)

        expect(screen.getByText('Marketing')).toBeInTheDocument()
    })

    it('should render current value', () => {
        render(<MarketingCard {...defaultProps} />)

        expect(screen.getByText('100')).toBeInTheDocument()

        const label = 'The count by period value of marketing campaigns is 100'
        expect(screen.getByLabelText(label)).toBeInTheDocument()
    })

    it('should render lifetime value', () => {
        render(<MarketingCard {...defaultProps} />)

        expect(screen.getByText('500 Lifetime')).toBeInTheDocument()

        const label = 'The lifetime value of marketing campaigns is 500'
        expect(screen.getByLabelText(label)).toBeInTheDocument()
    })

    it.skip('should render increased indicator', () => {
        render(<MarketingCard {...defaultProps} />)

        expect(screen.getByLabelText('The marketing campaigns value has increased')).toBeInTheDocument()
    })

    it.skip('should render decreased indicator', () => {
        render(<MarketingCard {...defaultProps} data={{ ...data, periodChange: 0 }} />)

        expect(screen.getByLabelText('The marketing campaigns value has decreased')).toBeInTheDocument()
    })

    describe('Emails/SMS', () => {
        it('should render sent entity', () => {
            render(<MarketingCard {...defaultProps} />)

            expect(screen.getByText('1,214')).toBeInTheDocument()

            expect(screen.getByTestId('fa-paper-plane')).toHaveClass('fa-paper-plane')
            expect(screen.getByLabelText('The sent value is 1,214')).toBeInTheDocument()
        })

        it('should render delivered entity', () => {
            render(<MarketingCard {...defaultProps} />)

            expect(screen.getByText('1,032')).toBeInTheDocument()

            expect(screen.getByTestId('fa-inbox-full')).toHaveClass('fa-inbox-full')
            expect(screen.getByLabelText('The delivered value is 1,032')).toBeInTheDocument()
        })

        it('should render viewed entity', () => {
            render(<MarketingCard {...defaultProps} />)

            expect(screen.getByText('521')).toBeInTheDocument()

            expect(screen.getByTestId('fa-eyes')).toHaveClass('fa-eyes')
            expect(screen.getByLabelText('The viewed value is 521')).toBeInTheDocument()
        })

        it('should render clicked entity', () => {
            render(<MarketingCard {...defaultProps} />)

            expect(screen.getByText('623')).toBeInTheDocument()

            expect(screen.getByTestId('fa-envelope-open')).toHaveClass('fa-envelope-open')
            expect(screen.getByLabelText('The clicked value is 623')).toBeInTheDocument()
        })
    })
})

const data: ApiMarketing = {
    countByPeriod: 100,
    lifetimeTotal: 500,
    periodChange: 1,
    emailSms: {
        sentSum: 1214,
        deliveredSum: 1032,
        viewedSum: 521,
        clickedSum: 623,
    },
}

const defaultProps: MarketingCardProps = {
    campaignName: 'Marketing',
    data,
}
