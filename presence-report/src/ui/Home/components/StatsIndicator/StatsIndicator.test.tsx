import { render, screen } from '@/test/test-utils'
import StatsIndicator, { type StatsIndicatorProps } from './StatsIndicator'

describe('StatsIndicator', () => {
    it('should render value', () => {
        render(<StatsIndicator {...defaultProps} />)

        expect(screen.getByText(5)).toBeInTheDocument()
    })

    it.skip('should render increased indicator', () => {
        render(<StatsIndicator {...defaultProps} />)

        expect(screen.getByLabelText('The demo value has increased'))
    })

    it.skip('should render decreased indicator', () => {
        render(<StatsIndicator {...defaultProps} type="down" />)

        expect(screen.getByLabelText('The demo value has decreased'))
    })
})

const defaultProps: StatsIndicatorProps = {
    value: '5',
    type: 'up',
    ariaEntityLabel: 'Demo',
}
