import { fireEvent } from '@testing-library/react'
import TabItem from './TabItem'
import type { TabItemProps } from './TabItem'
import { render, screen } from '@/test/test-utils'
import '@testing-library/jest-dom'

describe('Tab Item', () => {
    it('should render tab names', () => {
        render(<TabItem {...defaultProps} />)
        expect(screen.getByText('Tab Label')).toBeInTheDocument()
    })
    it('should have active class if isSelected is true', () => {
        render(<TabItem {...defaultProps} isSelected={true} />)
        expect(screen.getByText('Tab Label')).toHaveClass('tw-bg-primary-500')
    })
    it('click handler should be called when button is pressed', () => {
        const onClickMock = vi.fn()
        render(<TabItem {...defaultProps} onClick={onClickMock} />)

        fireEvent.click(screen.getByText('Tab Label'))

        expect(onClickMock).toBeCalledTimes(1)
    })
})

const defaultProps: TabItemProps = {
    label: 'Tab Label',
    isSelected: false,
    onClick: () => {},
}
