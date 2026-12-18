import { render, screen } from '@/test/test-utils'
import Card from '.'

describe('Card', () => {
    describe('content', () => {
        it('should NOT be displayed by default', async () => {
            render(
                <Card.Container>
                    <p>Hello World</p>
                </Card.Container>
            )

            expect(screen.queryByText('Content')).toBeNull()
        })

        it('should be displayed if it is specified', async () => {
            render(
                <Card.Container>
                    <Card.Body>Content</Card.Body>
                </Card.Container>
            )

            expect(screen.getByText('Content')).toBeDefined()
        })
    })

    describe('footer', () => {
        it('should NOT be displayed by default', () => {
            render(
                <Card.Container>
                    <Card.Body>Content</Card.Body>
                </Card.Container>
            )

            expect(screen.queryByText('Footer')).toBeNull()
        })

        it('should be displayed if it is specified', () => {
            render(
                <Card.Container>
                    <Card.Body>Content</Card.Body>
                    <Card.Footer>Footer</Card.Footer>
                </Card.Container>
            )

            expect(screen.getByText('Footer')).toBeDefined()
        })
    })
})
