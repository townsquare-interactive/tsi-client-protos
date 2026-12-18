import { render, screen } from '@/test/test-utils'
import type { KeywordProps } from './Keyword'
import Keyword from './Keyword'

beforeAll(() => {
    window.matchMedia =
        window.matchMedia ||
        ((query: string) => ({
            matches: true,
            media: query,
            onchange: null,
            addEventListener: vi.fn(),
            removeEventListener: vi.fn(),
            dispatchEvent: vi.fn(),
            addListener: vi.fn(),
            removeListener: vi.fn(),
        }))
})

const mockUseGreater = vi.fn()

vi.mock('@/hooks/useBreakpoint.ts', () => ({
    useGreater: (breakpoint: string) => mockUseGreater(breakpoint),
}))

vi.mock('@/stores/features.ts', () => ({
    useFeatures: () => ({
        enableSERPResultsReporting: true,
    }),
}))

describe('Keyword', () => {
    it('should render title', () => {
        render(<Keyword {...defaultProps} />)

        expect(screen.getByText('Title')).toBeInTheDocument()
    })

    it('should render months', () => {
        render(<Keyword {...defaultProps} />)

        expect(screen.getByText('5 Months')).toBeInTheDocument()
    })

    it('should render month (single form)', () => {
        render(<Keyword {...defaultProps} months={1} />)

        expect(screen.getByText('1 Month')).toBeInTheDocument()
    })

    it('should render Modal component', () => {
        mockUseGreater.mockReturnValue(true)

        render(<Keyword {...defaultProps} months={1} />)

        expect(screen.queryByTestId('modal')).toBeInTheDocument()
    })
})

const defaultProps: KeywordProps = {
    title: 'Title',
    months: 5,
    serpScreenshotUrls: [],
}
