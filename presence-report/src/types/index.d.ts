/* eslint-disable @typescript-eslint/no-explicit-any */

export {}

declare module 'react' {
    namespace JSX {
        interface IntrinsicElements {
            'swiper-container': any
            'swiper-slide': any
        }
    }
}
