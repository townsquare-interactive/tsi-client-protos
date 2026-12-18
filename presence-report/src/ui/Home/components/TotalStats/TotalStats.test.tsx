import { render, screen } from '@/test/test-utils'
import TotalStats, { type TotalStatsProps } from './TotalStats'

describe('TotalStats', () => {
    it('should render label', () => {
        render(<TotalStats {...defaultProps} />)

        expect(screen.getByText('Label')).toBeInTheDocument()
    })

    it.skip('should render increased indicator', () => {
        render(<TotalStats {...defaultProps} />)

        expect(screen.getByLabelText('The label value has increased')).toBeInTheDocument()
    })

    it.skip('should render decreased indicator', () => {
        render(<TotalStats {...defaultProps} indicatorChangeType="down" />)

        expect(screen.getByLabelText('The label value has decreased')).toBeInTheDocument()
    })

    it('should render total label', () => {
        render(<TotalStats {...defaultProps} />)

        expect(screen.getByText('100')).toBeInTheDocument()
        expect(screen.getByLabelText('The label value is 100')).toBeInTheDocument()
    })

    it('should render lifetime label', () => {
        render(<TotalStats {...defaultProps} />)

        expect(screen.getByText('200 Lifetime')).toBeInTheDocument()
        expect(screen.getByLabelText('The label lifetime value is 200')).toBeInTheDocument()
    })
})

const defaultProps: TotalStatsProps = {
    label: 'Label',
    indicatorChangeType: 'up',
    total: '100',
    lifetime: '200',
}
