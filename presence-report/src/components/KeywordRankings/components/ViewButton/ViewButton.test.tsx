import { fireEvent, render, screen } from '@/test/test-utils'
import ViewButton from './ViewButton'

describe('ViewButton', () => {
    const mockedOnClick = vi.fn()

    it('should render icon', () => {
        render(<ViewButton onClick={mockedOnClick} />)

        expect(screen.getByTestId('eye-icon')).toHaveClass('fa-eye')
    })

    it('should call handler on click', () => {
        render(<ViewButton onClick={mockedOnClick} />)

        expect(mockedOnClick).toBeCalledTimes(0)

        fireEvent.click(screen.getByRole('button'))

        expect(mockedOnClick).toBeCalledTimes(1)
    })
})
