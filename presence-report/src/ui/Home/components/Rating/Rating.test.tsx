import { render, screen } from '@/test/test-utils'
import Rating, { ACTIVE_RATING_CLASSNAMES } from './Rating'

describe('Rating', () => {
    const getIcons = (rating: number) => {
        render(<Rating value={rating} />)

        return screen.getAllByTestId('star-icon')
    }

    it('should render 5 stars', () => {
        const icons = getIcons(5)

        expect(icons).toHaveLength(5)
    })

    it('should render 0 "filled" stars', () => {
        const icons = getIcons(0)

        expect(isActiveStar(icons[0])).toBeFalsy()
        expect(isActiveStar(icons[1])).toBeFalsy()
        expect(isActiveStar(icons[2])).toBeFalsy()
        expect(isActiveStar(icons[3])).toBeFalsy()
        expect(isActiveStar(icons[4])).toBeFalsy()
    })

    it('should render 2 "filled" stars for integer rating', () => {
        const icons = getIcons(2)

        expect(isActiveStar(icons[0])).toBeTruthy()
        expect(isActiveStar(icons[1])).toBeTruthy()
        expect(isActiveStar(icons[2])).toBeFalsy()
        expect(isActiveStar(icons[3])).toBeFalsy()
        expect(isActiveStar(icons[4])).toBeFalsy()
    })

    it('should render 2 "filled" stars for the floating point rating (e.g `2.5`)', () => {
        const icons = getIcons(2.5)

        expect(isActiveStar(icons[0])).toBeTruthy()
        expect(isActiveStar(icons[1])).toBeTruthy()
        expect(isActiveStar(icons[2])).toBeFalsy()
        expect(isActiveStar(icons[3])).toBeFalsy()
        expect(isActiveStar(icons[4])).toBeFalsy()
    })

    it('should render 5 "filled" stars', () => {
        const icons = getIcons(5)

        expect(isActiveStar(icons[0])).toBeTruthy()
        expect(isActiveStar(icons[1])).toBeTruthy()
        expect(isActiveStar(icons[2])).toBeTruthy()
        expect(isActiveStar(icons[3])).toBeTruthy()
        expect(isActiveStar(icons[4])).toBeTruthy()
    })

    it('should render 5 "filled" stars when the rating is greater than `5`', () => {
        const icons = getIcons(10)

        expect(icons).toHaveLength(5)
        expect(isActiveStar(icons[0])).toBeTruthy()
        expect(isActiveStar(icons[1])).toBeTruthy()
        expect(isActiveStar(icons[2])).toBeTruthy()
        expect(isActiveStar(icons[3])).toBeTruthy()
        expect(isActiveStar(icons[4])).toBeTruthy()
    })
})

const isActiveStar = (element: Element) => {
    const classNames = ACTIVE_RATING_CLASSNAMES.split(' ')
    const contains = classNames.every((className) => element.classList.contains(className))

    return contains
}
