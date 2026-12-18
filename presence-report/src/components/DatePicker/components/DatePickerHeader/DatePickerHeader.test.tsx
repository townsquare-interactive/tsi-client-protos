import { fireEvent, render, screen } from '@/test/test-utils'
import type { DatePickerHeaderProps } from './DatePickerHeader'
import DatePickerHeader from './DatePickerHeader'

describe('DatePickerHeader', () => {
    describe('Label', () => {
        it('should be rendered label', () => {
            render(<DatePickerHeader {...defaultProps} />)

            expect(screen.getByText('Label')).toBeInTheDocument()
        })

        it('should be called `onClick` handler when the header label is pressed', () => {
            render(<DatePickerHeader {...defaultProps} />)

            expect(headerButtonOnClickMock).toBeCalledTimes(0)
            fireEvent.click(screen.getByText('Label'))
            expect(headerButtonOnClickMock).toBeCalledTimes(1)
        })
    })

    describe('The prev month button', () => {
        const getButton = () => {
            return screen.getByLabelText('Go to the prev month')
        }

        it('should be rendered', () => {
            render(<DatePickerHeader {...defaultProps} />)

            expect(getButton()).toBeInTheDocument()
        })

        it('should be called `onClick` handler when the button is pressed', () => {
            render(<DatePickerHeader {...defaultProps} />)

            expect(leftButtonOnClickMock).toBeCalledTimes(0)
            fireEvent.click(getButton())
            expect(leftButtonOnClickMock).toBeCalledTimes(1)
        })

        it('should be disabled when `disabled` prop is specified', () => {
            render(
                <DatePickerHeader
                    {...defaultProps}
                    leftButtonProps={{
                        ...defaultProps.leftButtonProps,
                        disabled: true,
                    }}
                />
            )

            const button = getButton()

            expect(button).toBeDisabled()

            // onClick handler should not be called when clicked
            expect(leftButtonOnClickMock).toBeCalledTimes(0)
            fireEvent.click(button)
            expect(leftButtonOnClickMock).toBeCalledTimes(0)
        })
    })

    describe('The next month button', () => {
        const getButton = () => {
            return screen.getByLabelText('Go to the next month')
        }

        it('should be rendered', () => {
            render(<DatePickerHeader {...defaultProps} />)

            expect(getButton()).toBeInTheDocument()
        })

        it('should be called `onClick` handler when the button is pressed', () => {
            render(<DatePickerHeader {...defaultProps} />)

            expect(rightButtonOnClickMock).toBeCalledTimes(0)
            fireEvent.click(getButton())
            expect(rightButtonOnClickMock).toBeCalledTimes(1)
        })

        it('should be disabled when `disabled` prop is specified', () => {
            render(
                <DatePickerHeader
                    {...defaultProps}
                    rightButtonProps={{
                        ...defaultProps.rightButtonProps,
                        disabled: true,
                    }}
                />
            )

            const button = getButton()

            expect(button).toBeDisabled()

            // onClick handler should not be called when clicked
            expect(rightButtonOnClickMock).toBeCalledTimes(0)
            fireEvent.click(button)
            expect(rightButtonOnClickMock).toBeCalledTimes(0)
        })
    })
})

const headerButtonOnClickMock = vi.fn()
const leftButtonOnClickMock = vi.fn()
const rightButtonOnClickMock = vi.fn()

const defaultProps: DatePickerHeaderProps = {
    label: 'Label',
    onHeaderClick: headerButtonOnClickMock,
    leftButtonProps: {
        onClick: leftButtonOnClickMock,
    },
    rightButtonProps: {
        onClick: rightButtonOnClickMock,
    },
}
