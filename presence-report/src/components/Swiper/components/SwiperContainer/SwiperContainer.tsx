/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, type PropsWithChildren, useRef, useState } from 'react'
import Pagination from '../SwiperPagination'
import { SwiperContext } from '../SwiperContext'

import { register, type SwiperContainer } from 'swiper/element/bundle'
import { Swiper } from 'swiper'

type SwiperContainerProps = PropsWithChildren & {
    onSlideChange?: (index: number) => void
}

let registered = false

if (!registered) {
    // Register Swiper web component
    register()

    // Mark as registered
    registered = true
}

export default function SwiperContainer(props: SwiperContainerProps) {
    const swiperRef = useRef<SwiperContainer>(null)
    const [currentIndex, setCurrentIndex] = useState(0)
    const [totalIndexes, setTotalIndexes] = useState(0)

    const pagination = {
        indexes: {
            current: currentIndex,
            total: totalIndexes,
        },
        next: () => {
            if (!swiperRef.current) {
                logError('Unable to swipe to next slide. SwiperRef is empty')
                return
            }

            swiperRef.current?.swiper.slideNext()
        },
        prev: () => {
            if (!swiperRef.current) {
                logError('Unable to swipe to prev slide. SwiperRef is empty')
                return
            }

            swiperRef.current.swiper.slidePrev()
        },
    }

    useEffect(() => {
        if (!swiperRef.current) return

        // Add event listener
        swiperRef.current.addEventListener('swiperslidechange', (e) => {
            const [instance] = (e as any).detail as [Swiper]

            setCurrentIndex(instance.activeIndex)
            props.onSlideChange?.(instance.activeIndex)
        })

        // initialize swiper
        swiperRef.current.initialize()

        const swiper = swiperRef.current.swiper

        setTotalIndexes(swiper.slides.length)
        setCurrentIndex(swiper.activeIndex)
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    return (
        <SwiperContext.Provider value={{ pagination }}>
            <swiper-container ref={swiperRef} init="false">
                {props.children}
            </swiper-container>

            <Pagination />
        </SwiperContext.Provider>
    )
}

const logError = (message: string) => {
    console.error(`[swiper] ${message}`)
}
