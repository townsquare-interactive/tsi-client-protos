import { render, screen } from '@/test/test-utils'
import type { BusinessGenerationDetailsProps } from './BusinessGenerationDetails'
import BusinessGenerationDetails from './BusinessGenerationDetails'
import type { ApiShortStats } from '@/types/api'

describe('BusinessGenerationDetails', () => {
    it('should render label', () => {
        render(<BusinessGenerationDetails {...defaultProps} />)

        expect(screen.getByText('Label')).toBeInTheDocument()
    })

    it('should render indicator value', () => {
        render(<BusinessGenerationDetails {...defaultProps} />)

        expect(screen.getByText('100')).toBeInTheDocument()
        expect(screen.getByLabelText('The label value is 100')).toBeInTheDocument()
    })

    it('should render indicator info when it is specified', () => {
        render(<BusinessGenerationDetails {...defaultProps} data={{ ...defaultProps.data, details: ['Some Extra Info'] }} />)

        expect(screen.getByText('Some Extra Info')).toBeInTheDocument()
    })

    it.skip('should render increased indicator ', () => {
        render(<BusinessGenerationDetails {...defaultProps} />)

        const label = 'The label value has increased'
        expect(screen.getByLabelText(label)).toBeInTheDocument()
    })

    it.skip('should render decreased indicator', () => {
        render(<BusinessGenerationDetails {...defaultProps} data={{ ...defaultProps.data, periodChange: 0 }} />)

        const label = 'The label value has decreased'
        expect(screen.getByLabelText(label)).toBeInTheDocument()
    })
})

const data: ApiShortStats = {
    countByPeriod: 100,
    periodChange: 1,
}

const defaultProps: BusinessGenerationDetailsProps = {
    label: 'Label',
    data,
}
