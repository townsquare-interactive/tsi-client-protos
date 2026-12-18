import { render, screen } from '@/test/test-utils'
import type { ClientInfoProps } from './ClientInfo'
import ClientInfo from './ClientInfo'

describe('ClientInfo', () => {
    const getLink = () => {
        return screen.queryByRole('link', {
            name: 'example.com',
        })
    }

    it('should render client name and link', () => {
        render(<ClientInfo {...defaultProps} />)

        expect(screen.getByText('Client Name')).toBeInTheDocument()
        expect(getLink()).toBeInTheDocument()
    })

    it('should render only client name', () => {
        render(<ClientInfo {...defaultProps} link={null} />)

        expect(screen.getByText('Client Name')).toBeInTheDocument()
        expect(getLink()).toBeNull()
    })

    it('should render only link', () => {
        render(<ClientInfo {...defaultProps} name={null} />)

        expect(screen.queryByText('Client Name')).toBeNull()
        expect(getLink()).toBeInTheDocument()
    })

    it('should render nothing', () => {
        render(<ClientInfo link={null} name={null} />)

        expect(screen.queryByText('Client Name')).toBeNull()
        expect(getLink()).toBeNull()
    })
})

const defaultProps: ClientInfoProps = {
    name: 'Client Name',
    link: 'https://example.com',
}
