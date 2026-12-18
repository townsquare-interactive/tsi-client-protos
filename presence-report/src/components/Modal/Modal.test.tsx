import { render, screen } from '@/test/test-utils'
import type { ModalProps } from './Modal'
import Modal from './Modal'

describe('Modal', () => {
    it('should NOT be displayed when `isOpen` prop set to `false`', () => {
        render(
            <Modal {...defaultProps}>
                <p>Content</p>
            </Modal>
        )

        expect(screen.queryByTestId('modal')).toBeNull()
    })

    it('should be displayed when `isOpen` prop set to `true`', () => {
        render(
            <Modal {...defaultProps} isOpen={true}>
                <p>Content</p>
            </Modal>
        )

        expect(screen.getByTestId('modal')).toBeDefined()
    })

    it('content should be displayed', () => {
        render(
            <Modal {...defaultProps} isOpen={true}>
                <p>Content</p>
            </Modal>
        )

        expect(screen.getByText('Content')).toBeDefined()
    })

    describe('`onClose` handler', () => {
        it('should NOT be called by default', () => {
            render(
                <Modal {...defaultProps} isOpen={true}>
                    <p>Content</p>
                </Modal>
            )

            expect(closeModalMock).toBeCalledTimes(0)
        })
    })
})

const closeModalMock = vi.fn()
const afterCloseMock = vi.fn()

const defaultProps: ModalProps = {
    isOpen: false,
    footer: <></>,
    closeModal: closeModalMock,
    afterClose: afterCloseMock,
}
