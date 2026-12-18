import { render, screen } from '@/test/test-utils'
import ChangeBadge, { type ChangeBadgeProps } from './ChangeBadge'

describe('ChangeBadge', () => {
    describe('vertical', () => {
        it('should render correct icon and text for `up` change type', () => {
            render(<ChangeBadge {...defaultProps} vertical type="up" />)

            expect(screen.getByTestId('badge-icon-up')).toHaveClass('fa-arrow-up')
            expect(screen.getByText('100')).toBeInTheDocument()
        })

        it('should render correct icon and text for `down` change type', () => {
            render(<ChangeBadge {...defaultProps} vertical type="down" />)

            expect(screen.getByTestId('badge-icon-down')).toHaveClass('fa-arrow-down')
            expect(screen.getByText('100')).toBeInTheDocument()
        })

        it('should render only icon for `no-change` change type', () => {
            render(<ChangeBadge {...defaultProps} vertical type="no-change" />)

            expect(screen.getByTestId('badge-icon-no')).toHaveClass('fa-dash')
            expect(screen.queryByText('100')).toBeFalsy()
        })
    })

    describe('horizontal', () => {
        it('should render correct icon and text for `up` change type', () => {
            render(<ChangeBadge {...defaultProps} type="up" />)

            expect(screen.getByTestId('badge-icon-up')).toHaveClass('fa-arrow-up')
            expect(screen.getByText('100')).toBeInTheDocument()
        })

        it('should render correct icon and text for `down` change type', () => {
            render(<ChangeBadge {...defaultProps} type="down" />)

            expect(screen.getByTestId('badge-icon-down')).toHaveClass('fa-arrow-down')
            expect(screen.getByText('100')).toBeInTheDocument()
        })

        it('should render only icon for `no-change` change type', () => {
            render(<ChangeBadge {...defaultProps} type="no-change" />)

            expect(screen.getByTestId('badge-icon-no')).toHaveClass('fa-dash')
            expect(screen.queryByText('100')).toBeFalsy()
        })
    })
})

const defaultProps: ChangeBadgeProps = {
    type: 'up',
    value: 100,
}
