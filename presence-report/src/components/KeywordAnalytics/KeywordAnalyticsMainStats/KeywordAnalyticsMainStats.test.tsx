import { render, screen } from '@/test/test-utils'
import KeywordAnalyticsMainStats, { type KeywordAnalyticsMainStatsProps } from './KeywordAnalyticsMainStats'

describe('KeywordAnalyticsMainStats', () => {
    it('should render title', () => {
        render(<KeywordAnalyticsMainStats {...defaultProps} />)

        expect(screen.getByText('Total Rankings')).toBeInTheDocument()
    })

    describe('current and total values', () => {
        const getByValue = (text: string) => {
            return screen.getByText((_content, element) => {
                if (!element) {
                    return false
                }

                return element.textContent === text
            })
        }

        it('should render 50 / 100', () => {
            render(<KeywordAnalyticsMainStats {...defaultProps} />)

            expect(getByValue('50 / 100')).toBeInTheDocument()
        })

        it('should render 1K / 10K', () => {
            render(
                <KeywordAnalyticsMainStats
                    {...defaultProps}
                    value={{
                        current: 1000,
                        total: 10000,
                    }}
                />
            )

            expect(getByValue('1K / 10K')).toBeInTheDocument()
        })

        it('should render 10K / 100K', () => {
            render(
                <KeywordAnalyticsMainStats
                    {...defaultProps}
                    value={{
                        current: 10000,
                        total: 100000,
                    }}
                />
            )

            expect(getByValue('10K / 100K')).toBeInTheDocument()
        })

        it('should render 100K / 1M', () => {
            render(
                <KeywordAnalyticsMainStats
                    {...defaultProps}
                    value={{
                        current: 100000,
                        total: 1000000,
                    }}
                />
            )

            expect(getByValue('100K / 1M')).toBeInTheDocument()
        })
    })

    describe('percentage of phrases', () => {
        it('should render 0%', () => {
            render(<KeywordAnalyticsMainStats {...defaultProps} phrasesPercentage={0} />)

            expect(screen.getByText('0% of Phrases')).toBeInTheDocument()
        })

        it('should render 10%', () => {
            render(<KeywordAnalyticsMainStats {...defaultProps} phrasesPercentage={10} />)

            expect(screen.getByText('10% of Phrases')).toBeInTheDocument()
        })

        it('should render 55%', () => {
            render(<KeywordAnalyticsMainStats {...defaultProps} phrasesPercentage={55} />)

            expect(screen.getByText('55% of Phrases')).toBeInTheDocument()
        })

        it('should render 100%', () => {
            render(<KeywordAnalyticsMainStats {...defaultProps} phrasesPercentage={100} />)

            expect(screen.getByText('100% of Phrases')).toBeInTheDocument()
        })

        it('should render 150%', () => {
            render(<KeywordAnalyticsMainStats {...defaultProps} phrasesPercentage={150} />)

            expect(screen.getByText('150% of Phrases')).toBeInTheDocument()
        })
    })

    describe.skip('search volume', () => {
        it('should render 100', () => {
            render(<KeywordAnalyticsMainStats {...defaultProps} searchVol={100} />)

            expect(screen.getByText('Search Vol 100')).toBeInTheDocument()
        })

        it('should render 1K', () => {
            render(<KeywordAnalyticsMainStats {...defaultProps} searchVol={1000} />)

            expect(screen.getByText('Search Vol 1K')).toBeInTheDocument()
        })

        it('should render 10K', () => {
            render(<KeywordAnalyticsMainStats {...defaultProps} searchVol={10000} />)

            expect(screen.getByText('Search Vol 10K')).toBeInTheDocument()
        })

        it('should render 100K', () => {
            render(<KeywordAnalyticsMainStats {...defaultProps} searchVol={100000} />)

            expect(screen.getByText('Search Vol 100K')).toBeInTheDocument()
        })

        it('should render 1.5M', () => {
            render(<KeywordAnalyticsMainStats {...defaultProps} searchVol={1500000} />)

            expect(screen.getByText('Search Vol 1.5M')).toBeInTheDocument()
        })
    })
})

const defaultProps: KeywordAnalyticsMainStatsProps = {
    value: {
        current: 50,
        total: 100,
    },
    phrasesPercentage: 50,
    searchVol: 1000,
}
