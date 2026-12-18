import { render, screen } from '@/test/test-utils'
import type { ReviewCardProps } from './ReviewCard'
import ReviewCard from './ReviewCard'

describe('ReviewCard', () => {
    it('should render title', () => {
        render(<ReviewCard {...defaultProps} />)

        expect(screen.getByText('Title')).toBeInTheDocument()
    })

    it('should render description', () => {
        render(<ReviewCard {...defaultProps} />)

        expect(screen.getByText('Description')).toBeInTheDocument()
    })

    describe('header stats', () => {
        it('should render value', () => {
            render(<ReviewCard {...defaultProps} />)

            expect(screen.getByText('100')).toBeInTheDocument()
        })

        it.skip('should render increased indicator', () => {
            render(<ReviewCard {...defaultProps} />)

            expect(screen.getByLabelText('The title description value has increased')).toBeInTheDocument()
        })

        it.skip('should render decreased indicator', () => {
            render(<ReviewCard {...defaultProps} header={{ ...header, stats: { ...header.stats, type: 'down' } }} />)

            expect(screen.getByLabelText('The title description value has decreased')).toBeInTheDocument()
        })
    })

    it('should render the footer entity', () => {
        render(<ReviewCard {...defaultProps} />)

        expect(screen.getByText('Footer Label')).toBeInTheDocument()
        expect(screen.getByText('Footer Value')).toBeInTheDocument()
    })
})

const header: ReviewCardProps['header'] = {
    title: 'Title',
    description: 'Description',
    stats: {
        value: '100',
        type: 'up',
    },
}

const footer: ReviewCardProps['footer'] = {
    label: 'Footer Label',
    value: 'Footer Value',
}

const defaultProps: ReviewCardProps = {
    header,
    footer,
}
