import { render, screen } from '@/test/test-utils'
import type { WebsiteLinkProps } from './WebsiteLink'
import WebsiteLink from './WebsiteLink'

describe('WebsiteLink', () => {
    it('should render link', () => {
        render(<WebsiteLink {...defaultProps} />)

        const link = screen.queryByRole('link', {
            name: 'example.com',
        })

        expect(link).toBeInTheDocument()
        expect(link).toHaveAttribute('href', 'https://example.com/')
    })

    it('should render link without "www"', () => {
        render(<WebsiteLink {...defaultProps} url={new URL('https://www.example.com')} />)

        expect(screen.getByText('example.com')).toBeInTheDocument()
        expect(screen.queryByText('www.example.com')).not.toBeInTheDocument()
    })
})

const defaultProps: WebsiteLinkProps = {
    url: new URL('https://example.com'),
}
