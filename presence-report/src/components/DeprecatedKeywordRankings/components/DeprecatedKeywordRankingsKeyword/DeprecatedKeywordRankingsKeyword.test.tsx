import { render, screen } from '@/test/test-utils'
import type { DeprecatedKeywordRankingsKeywordProps } from './DeprecatedKeywordRankingsKeyword'
import Keyword from './DeprecatedKeywordRankingsKeyword'

describe('DeprecatedKeywordRankingsKeyword', () => {
    it('should render title', () => {
        render(<Keyword {...defaultProps} />)

        expect(screen.getByText('Title')).toBeInTheDocument()
    })
})

const defaultProps: DeprecatedKeywordRankingsKeywordProps = {
    title: 'Title',
}
