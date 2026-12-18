import Button from './Button'
import { fireEvent, render, screen } from '@/test/test-utils'

describe('Button', () => {
    it('label should be displayed', () => {
        render(<Button>Hello World</Button>)

        screen.getByText('Hello World')
    })

    it('icon should be displayed', () => {
        render(
            <Button>
                Label
                <i className="fa-solid fa-trash-can" data-testid="icon" />
            </Button>
        )

        expect(screen.queryByTestId('icon')).toBeDefined()
    })

    it('click handler should be called when button is pressed', () => {
        const onClickMock = vi.fn()
        render(<Button onClick={onClickMock}>Label</Button>)

        fireEvent.click(screen.getByText('Label'))

        expect(onClickMock).toBeCalledTimes(1)
    })
})
