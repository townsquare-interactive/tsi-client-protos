import { render, screen } from '@/test/test-utils'
import TotalImpressions from './TotalImpressions'

describe('TotalImpressions', () => {
    it('should render clicks then CTR without aria labels', () => {
        render(<TotalImpressions data={{ impressions: 3000, clicks: 150, ctr: 0.05 }} />)

        const clicks = screen.getByText('150 Clicks')
        const ctr = screen.getByText('5.00% CTR')

        expect(Array.from(clicks.parentElement?.children ?? []).map((child) => child.textContent)).toEqual(['150 Clicks', '5.00% CTR'])
        expect(clicks).not.toHaveAttribute('aria-label')
        expect(ctr).not.toHaveAttribute('aria-label')
    })
})
