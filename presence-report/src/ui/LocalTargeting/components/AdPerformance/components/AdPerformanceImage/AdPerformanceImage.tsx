type AdPerformanceImageProps = {
    activeTooltipIndex: number
}

const images = [
    '/images/ad-performance-leaderboard.png',
    '/images/ad-performance-tile.png',
    '/images/ad-performance-monster.png',
    '/images/ad-performance-skyscraper.png',
    '/images/ad-performance-mobile.png',
]

export default function AdPerformanceImage(props: AdPerformanceImageProps) {
    const { activeTooltipIndex } = props

    return <div className="tw-bg-contain tw-bg-no-repeat tw-bg-bottom tw-h-full tw-w-full" style={{ backgroundImage: `url(${images[activeTooltipIndex]})` }} />
}
