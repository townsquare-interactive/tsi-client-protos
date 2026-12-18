import { render, screen } from '@/test/test-utils'
import Title from './Title'

describe('Title', () => {
    it('should render title', () => {
        render(<Title>Demo</Title>)

        expect(screen.getByText('Demo')).toBeInTheDocument()
    })
})
