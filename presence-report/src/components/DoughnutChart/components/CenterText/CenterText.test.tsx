import { render, screen } from '@/test/test-utils'
import type { CenterTextProps } from './CenterText'
import CenterText from './CenterText'

describe('CenterText', () => {
    it('should render title', () => {
        render(<CenterText {...defaultProps} />)

        expect(screen.getByText('Title')).toBeInTheDocument()
    })

    it('should render description', () => {
        render(<CenterText {...defaultProps} />)

        expect(screen.getByText('Description')).toBeInTheDocument()
    })
})

const defaultProps: CenterTextProps = {
    title: 'Title',
    description: 'Description',
    size: 100,
}
