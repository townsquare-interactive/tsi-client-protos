import { render, screen } from '@/test/test-utils'
import PageView, { type PageViewProps } from './PageView'

describe('PageView', () => {
    it('should render label', () => {
        render(<PageView {...defaultProps} />)

        expect(screen.getByText('Label')).toBeInTheDocument()
    })
})

const defaultProps: PageViewProps = {
    label: 'Label',
}
