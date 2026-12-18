import { createContext, useContext } from 'react'

type SwiperContext = {
    pagination: {
        indexes: {
            total: number
            current: number
        }
        next: () => void
        prev: () => void
    }
}

export const SwiperContext = createContext(null as unknown as SwiperContext)

export const useSwiperContext = () => {
    return useContext(SwiperContext)
}
