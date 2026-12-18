import Popover, { type PopoverProps } from './Popover'
import { fireEvent, render, screen } from '@/test/test-utils'

describe('Popover', () => {
    it('button should be displayed', () => {
        render(
            <Popover {...defaultProps}>
                <p>Content</p>
            </Popover>
        )

        expect(screen.getByText('Button')).toBeDefined()
    })

    it('should be closed by default', () => {
        render(
            <Popover {...defaultProps}>
                <p>Content</p>
            </Popover>
        )

        expect(screen.queryByText('Content')).toBeNull()
    })

    it('should be opened when `isOpen` prop is set to `true`', () => {
        render(
            <Popover {...defaultProps} isOpen={true}>
                <p>Content</p>
            </Popover>
        )

        expect(screen.getByText('Content')).toBeDefined()
    })

    it('should NOT be opened when `isOpen` prop is set to `false`', () => {
        render(
            <Popover {...defaultProps} isOpen={false}>
                <p>Content</p>
            </Popover>
        )

        expect(screen.queryByText('Content')).toBeNull()
    })

    describe('`onOpen` handler', () => {
        it('should NOT be called by default', () => {
            render(
                <Popover {...defaultProps}>
                    <p>Content</p>
                </Popover>
            )

            expect(onOpenMock).toBeCalledTimes(0)
        })

        it('should be called when button is pressed', () => {
            render(
                <Popover {...defaultProps}>
                    <p>Content</p>
                </Popover>
            )

            fireEvent.click(screen.getByText('Button'))

            expect(onOpenMock).toBeCalledTimes(1)
        })
    })

    describe('`onClose` handler', () => {
        it('should NOT be called by default', () => {
            render(
                <Popover {...defaultProps}>
                    <p>Content</p>
                </Popover>
            )

            expect(onCloseMock).toBeCalledTimes(0)
        })

        it('should be called when user is pressed on backdrop', () => {
            render(
                <Popover {...defaultProps} isOpen={true}>
                    <p>Content</p>
                </Popover>
            )

            fireEvent.click(screen.getByTestId('popover-backdrop'))

            expect(onCloseMock).toBeCalledTimes(1)
        })
    })

    describe('`afterClose` handler', () => {
        it('should NOT be called by default', () => {
            render(
                <Popover {...defaultProps}>
                    <p>Content</p>
                </Popover>
            )

            expect(afterCloseMock).toBeCalledTimes(0)
        })

        // TODO: `afterLeave` for `Transition` component is never called
        it.todo('should be called when popover was closed', () => {})
    })
})

const onOpenMock = vi.fn()
const onCloseMock = vi.fn()
const afterCloseMock = vi.fn()

const defaultProps: PopoverProps = {
    isOpen: false,
    label: 'Button',
    onOpen: onOpenMock,
    onClose: onCloseMock,
    afterClose: afterCloseMock,
}
