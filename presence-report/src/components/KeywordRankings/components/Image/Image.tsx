import { useEffect, useState, useMemo, type ImgHTMLAttributes } from 'react'

type ImageProps = ImgHTMLAttributes<HTMLImageElement>

const FAKE_PROGRESS_INTERVAL = 120
const FAKE_PROGRESS_MAX = 80
const FAKE_PROGRESS_EASING = 15
const COMPLETE_PROGRESS_DELAY = 200
const COMPLETE_PROGRESS_STEP_DIVISOR = 5
const COMPLETE_PROGRESS_THRESHOLD = 99.5

export default function Image(props: ImageProps) {
    const { src, className = '', alt, ...other } = props
    const [progress, setProgress] = useState(0)
    const [isLoaded, setIsLoaded] = useState(false)
    const [isImageVisible, setIsImageVisible] = useState(false)
    const [isSkipLoader, setIsSkipLoader] = useState(false)

    useEffect(() => {
        if (!src) return

        setProgress(0)
        setIsLoaded(false)
        setIsImageVisible(false)
        setIsSkipLoader(false)

        const img = new window.Image()
        img.src = src

        if (img.complete) {
            setIsSkipLoader(true)
            setIsLoaded(true)
            setIsImageVisible(true)
        } else {
            img.onload = () => setIsLoaded(true)
            img.onerror = () => setIsLoaded(true)
        }
    }, [src])

    useEffect(() => {
        if (isLoaded || isSkipLoader) return

        let progressValue = 0
        const interval = setInterval(() => {
            progressValue = Math.min(progressValue + (1 + (FAKE_PROGRESS_MAX - progressValue) / FAKE_PROGRESS_EASING), FAKE_PROGRESS_MAX)
            setProgress(Math.round(progressValue))
            if (progressValue >= FAKE_PROGRESS_MAX) clearInterval(interval)
        }, FAKE_PROGRESS_INTERVAL)

        return () => clearInterval(interval)
    }, [isLoaded, isSkipLoader])

    useEffect(() => {
        if (!(isLoaded && !isSkipLoader)) return

        const step = () => {
            setProgress((prev) => {
                const next = prev + (100 - prev) / COMPLETE_PROGRESS_STEP_DIVISOR
                if (next >= COMPLETE_PROGRESS_THRESHOLD) {
                    setTimeout(() => setIsImageVisible(true), COMPLETE_PROGRESS_DELAY)
                    return 100
                }
                requestAnimationFrame(step)
                return next
            })
        }

        requestAnimationFrame(step)
    }, [isLoaded, isSkipLoader])

    const isLoaderVisible = !isSkipLoader && !isImageVisible

    const progressBarStyle = useMemo(
        () => ({
            width: `${Math.floor(progress)}%`,
        }),
        [progress]
    )

    return (
        <>
            {isLoaderVisible && (
                <div className="tw-fixed tw-inset-0 tw-flex tw-flex-col tw-items-center tw-justify-center tw-space-y-3 tw-z-50 tw-pointer-events-none">
                    <div className="tw-w-[90px] tw-h-[10px] tw-rounded-full tw-bg-cyan-100/50 tw-overflow-hidden">
                        <div className="tw-h-full tw-bg-cyan-500 tw-transition-all tw-duration-200 tw-ease-out" style={progressBarStyle} />
                    </div>
                    <div className="tw-flex tw-justify-between tw-w-[90px] tw-text-cyan-500 tw-text-2xs tw-font-normal">
                        <span>Loading...</span>
                        <span className="tw-font-bold">{Math.floor(progress)}%</span>
                    </div>
                </div>
            )}

            {isImageVisible && (
                <img src={src} alt={alt} {...other} className={`tw-transition-opacity tw-duration-500 tw-ease-in tw-opacity-100 ${className}`} />
            )}
        </>
    )
}
