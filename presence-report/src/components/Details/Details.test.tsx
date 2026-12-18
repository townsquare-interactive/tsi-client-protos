import Details, { type DetailsProps } from './Details'
import { render, screen } from '@/test/test-utils'

describe('Details', () => {
    it('should render label', () => {
        render(<Details {...defaultProps} />)

        expect(screen.getByText('Label')).toBeInTheDocument()
    })

    it('should render value', () => {
        render(<Details {...defaultProps} />)

        expect(screen.getByText('60%')).toBeInTheDocument()
    })

    it('should render icon', () => {
        render(<Details {...defaultProps} />)

        expect(screen.getByTestId('details-icon')).toHaveClass('fa-magnifying-glass')
    })
})

const defaultProps: DetailsProps = {
    label: 'Label',
    value: '60%',
    icon: 'fa-magnifying-glass',
}
