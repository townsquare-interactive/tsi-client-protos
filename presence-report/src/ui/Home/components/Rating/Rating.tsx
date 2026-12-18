import { getRatingStars } from './helpers/getRatingStars'
interface RatingProps {
    value: number
}

export const ACTIVE_RATING_CLASSNAMES = 'tw-text-cyan-400'

export default function Rating(props: RatingProps) {
    const { value } = props
    const stars = getRatingStars()

    return (
        <div className="tw-flex tw-flex-row tw-gap-1">
            {stars.map((star) => (
                <div key={`star-${star}`} className="tw-w-5 tw-h-5">
                    <i
                        data-testid="star-icon"
                        className={`fa-solid fa-star ${value >= star ? ACTIVE_RATING_CLASSNAMES : 'tw-text-slate-200 dark:tw-text-slate-800'}`}
                    ></i>
                </div>
            ))}
        </div>
    )
}
