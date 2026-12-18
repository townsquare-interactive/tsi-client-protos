import { render, screen } from '@/test/test-utils'
import Leads from './Leads'

describe('Leads', () => {
    it('should render only the lifetime text with its aria label', () => {
        render(<Leads data={{ countByPeriod: 100, lifetimeTotal: 200, periodChange: 1 }} />)

        const lifetime = screen.getByLabelText('The lifetime lead count value is 200')

        expect(Array.from(lifetime.parentElement?.children ?? []).map((child) => child.textContent)).toEqual(['200 Lifetime'])
    })
})
