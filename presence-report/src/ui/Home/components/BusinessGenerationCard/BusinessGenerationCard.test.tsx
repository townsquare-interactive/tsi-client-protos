import { render, screen } from '@/test/test-utils'
import type { BusinessGenerationCardProps } from './BusinessGenerationCard'
import BusinessGenerationCard from './BusinessGenerationCard'
import type { ApiResponseBusinessGeneration } from '@/types/api'

describe('BusinessGenerationCard', () => {
    it('should render total payments value', () => {
        render(<BusinessGenerationCard {...defaultProps} />)

        const label = 'The payments value is $2,320'
        expect(screen.getByLabelText(label)).toBeDefined()
    })

    it('should render lifetime payments value', () => {
        render(<BusinessGenerationCard {...defaultProps} />)

        const label = 'The payments lifetime value is $11,345'
        expect(screen.getByLabelText(label)).toBeDefined()
    })

    it.skip('should render increased indicator type label', () => {
        render(<BusinessGenerationCard {...defaultProps} />)

        const label = 'The payments value has increased'
        expect(screen.getByLabelText(label)).toBeDefined()
    })

    it.skip('should render decreased indicator type label', () => {
        render(
            <BusinessGenerationCard
                {...defaultProps}
                data={{
                    ...data,
                    payments: { ...data.payments, periodChange: 0 },
                }}
            />
        )

        const label = 'The payments value has decreased'
        expect(screen.getByLabelText(label)).toBeDefined()
    })

    it('should render estimates generated label', () => {
        render(<BusinessGenerationCard {...defaultProps} />)

        expect(screen.getByText('Estimates Generated')).toBeInTheDocument()

        const label = 'The estimates generated value is 132'
        expect(screen.getByLabelText(label)).toBeDefined()
    })

    it('should render invoices generated label', () => {
        render(<BusinessGenerationCard {...defaultProps} />)

        expect(screen.getByText('Invoices Generated')).toBeInTheDocument()

        const label = 'The invoices generated value is 216'
        expect(screen.getByLabelText(label)).toBeDefined()
    })
})

const data: ApiResponseBusinessGeneration = {
    payments: {
        countByPeriod: 2320,
        lifetimeTotal: 11345,
        periodChange: 1,
    },
    estimatesGenerated: {
        countByPeriod: 132,
        periodChange: 1,
    },
    invoicesGenerated: {
        countByPeriod: 216,
        periodChange: 1,
    },
}

const defaultProps: BusinessGenerationCardProps = {
    data,
}
