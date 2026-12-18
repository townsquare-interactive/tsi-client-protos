import { render, screen } from '@/test/test-utils'
import FooterStats from './FooterStats'

describe('FooterStats', () => {
    it('should render label and value for `col` type', () => {
        render(<FooterStats label="Label" value="Value" />)

        expect(screen.getByText('Label')).toBeInTheDocument()
        expect(screen.getByText('Value')).toBeInTheDocument()
    })

    it('should render label and value for `row` type', () => {
        render(<FooterStats label="Label" value="Value" />)

        expect(screen.getByText('Label')).toBeInTheDocument()
        expect(screen.getByText('Value')).toBeInTheDocument()
    })
})
