import { render, screen } from '@/test/test-utils'
import DatePickerButton from './DatePickerButton'

describe('DatePickerButton', () => {
    it('should render left icon', () => {
        render(<DatePickerButton position="left" />)

        expect(screen.getByTestId('chevron-left')).toHaveClass('fa-chevron-left')
    })

    it('should render right icon', () => {
        render(<DatePickerButton position="right" />)

        expect(screen.getByTestId('chevron-right')).toHaveClass('fa-chevron-right')
    })
})
