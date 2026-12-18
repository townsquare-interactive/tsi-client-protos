import { render, screen } from '@/test/test-utils'
import type { BodyStatsProps } from './BodyStats'
import BodyStats from './BodyStats'

describe('BodyStats', () => {
    it('should render title', () => {
        render(<BodyStats {...defaultProps} />)

        expect(screen.getByText('Title')).toBeInTheDocument()
    })

    it('should render description when it is specified', () => {
        render(<BodyStats {...defaultProps} description="Description" />)

        expect(screen.getByText('Description')).toBeInTheDocument()
    })

    it('should NOT render description when it is NOT specified', () => {
        render(<BodyStats {...defaultProps} />)

        expect(screen.queryByText('Description')).not.toBeInTheDocument()
    })

    it.skip('should render increased indicator', () => {
        render(<BodyStats {...defaultProps} />)

        expect(screen.getByLabelText('The title value has increased')).toBeInTheDocument()
    })

    it.skip('should render decreased indicator', () => {
        render(<BodyStats {...defaultProps} indicator={{ ...defaultProps.indicator, changeType: 'down' }} />)

        expect(screen.getByLabelText('The title value has decreased')).toBeInTheDocument()
    })
})

const defaultProps: BodyStatsProps = {
    title: 'Title',
    indicator: {
        value: '10',
        changeType: 'up',
    },
}
