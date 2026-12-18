import type { PropsWithChildren } from 'react'

type SwiperSlideProps = PropsWithChildren & {
    className?: string
}

export default function SwiperSlide(props: SwiperSlideProps) {
    return <swiper-slide class={props.className}>{props.children}</swiper-slide>
}
