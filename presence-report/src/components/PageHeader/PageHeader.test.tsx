import { render, screen } from '@/test/test-utils'
import type { PageHeaderProps } from './PageHeader'
import PageHeader from './PageHeader'

describe('PageHeader', () => {
    it('should render page title', () => {
        render(<PageHeader {...defaultProps} />)

        expect(screen.getByText('Page Title')).toBeInTheDocument()
    })

    it('should render client info', () => {
        render(<PageHeader {...defaultProps} />)

        expect(screen.getByText('Client Name')).toBeInTheDocument()
        expect(screen.getByRole('link', { name: 'example.com' })).toBeInTheDocument()
    })
})

const defaultProps: PageHeaderProps = {
    title: 'Page Title',
    client: {
        name: 'Client Name',
        link: 'https://example.com',
    },
}
