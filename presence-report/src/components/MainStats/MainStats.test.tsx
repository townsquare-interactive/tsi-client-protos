import { render, screen } from '@/test/test-utils'
import MainStats from './MainStats'

const siblingTexts = (el: HTMLElement) => Array.from(el.parentElement?.children ?? []).map((child) => child.textContent)

describe('MainStats', () => {
    it('should render every text in order with its own aria label', () => {
        render(
            <MainStats
                title="Title"
                value="1"
                indicatorType="up"
                texts={[{ value: 'First text', aria: 'aria first' }, { value: 'Second text', aria: 'aria second' }, { value: 'Third text' }]}
            />
        )

        const first = screen.getByText('First text')

        expect(siblingTexts(first)).toEqual(['First text', 'Second text', 'Third text'])
        expect(first).toHaveAttribute('aria-label', 'aria first')
        expect(screen.getByText('Second text')).toHaveAttribute('aria-label', 'aria second')
        expect(screen.getByText('Third text')).not.toHaveAttribute('aria-label')
    })
})
