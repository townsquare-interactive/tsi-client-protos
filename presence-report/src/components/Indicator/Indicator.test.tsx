import { render, screen } from '@/test/test-utils'
import Indicator from './Indicator'

describe.skip('Indicator', () => {
    it('should render increased indicator', () => {
        render(<Indicator type="up" ariaEntityLabel="indicator" />)

        const label = 'The indicator value has increased'
        expect(screen.getByLabelText(label)).toBeDefined()
    })

    it('should render decreased indicator', () => {
        render(<Indicator type="down" ariaEntityLabel="indicator" />)

        const label = 'The indicator value has decreased'
        expect(screen.getByLabelText(label)).toBeDefined()
    })

    it('should render nothing when there are no changes', () => {
        const { container } = render(<Indicator type="no-change" ariaEntityLabel="indicator" />)

        expect(container).toBeEmptyDOMElement()
        expect(screen.queryByLabelText('The indicator value has increased')).toBeNull()
        expect(screen.queryByLabelText('The indicator value has decreased')).toBeNull()
    })
})
