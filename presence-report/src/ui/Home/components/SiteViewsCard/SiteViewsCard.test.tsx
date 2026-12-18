import { render, screen } from '@/test/test-utils'
import SiteViewsCard, { type SiteViewsCardProps } from './SiteViewsCard'
import type { ApiResponseTraffic } from '@/types/api'

describe('SiteViewsCard', () => {
    it('should render total views value', () => {
        render(<SiteViewsCard {...defaultProps} />)

        const label = 'The total views value is 350'
        expect(screen.getByLabelText(label)).toBeDefined()
    })

    it('should render lifetime views value', () => {
        render(<SiteViewsCard {...defaultProps} />)

        const label = 'The total views lifetime value is 11,345'
        expect(screen.getByLabelText(label)).toBeDefined()
    })

    it('should render the sum of desktop views', () => {
        render(<SiteViewsCard {...defaultProps} />)

        const label = 'The sum of desktop views is 125'
        expect(screen.getByLabelText(label)).toBeDefined()
    })

    it('should render the percent of desktop views', () => {
        render(<SiteViewsCard {...defaultProps} />)

        const label = 'The percent of desktop views is 38%'
        expect(screen.getByLabelText(label)).toBeDefined()
    })

    it('should render the sum of mobile & tablet views', () => {
        render(<SiteViewsCard {...defaultProps} />)

        const label = 'The sum of mobile & tablet views is 125'
        expect(screen.getByLabelText(label)).toBeDefined()
    })

    it('should render the percent of mobile & tablet views', () => {
        render(<SiteViewsCard {...defaultProps} />)

        const label = 'The percent of mobile & tablet views is 62%'
        expect(screen.getByLabelText(label)).toBeDefined()
    })

    it('should render traffic source entities', () => {
        render(<SiteViewsCard {...defaultProps} />)

        expect(screen.getByLabelText('The share of the search traffic source is 60%')).toBeInTheDocument()
        expect(screen.getByLabelText('The share of the referral traffic source is 90%')).toBeInTheDocument()
        expect(screen.getByLabelText('The share of the direct traffic source is 31%')).toBeInTheDocument()
    })
})

const data: ApiResponseTraffic = {
    totalViewsByPeriod: 350,
    lifetimePageViewsTotal: 11345,
    periodChange: 1,
    byDevice: {
        desktop: {
            pageViewsSum: 125,
            pageViewsPercent: 0.38,
        },
        mobileAndTablet: {
            pageViewsSum: 125,
            pageViewsPercent: 0.62,
        },
    },
    bySource: {
        searchPercent: 0.6,
        referralPercent: 0.9,
        directPercent: 0.31,
    },
}

const defaultProps: SiteViewsCardProps = {
    data,
}
