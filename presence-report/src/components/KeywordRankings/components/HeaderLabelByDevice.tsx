import { useGreater } from '@/hooks/useBreakpoint'

type HeaderLabelByDeviceProps = {
    desktop: string
    fallback: string
}

const HeaderLabelByDevice = (props: HeaderLabelByDeviceProps) => {
    const { desktop, fallback } = props
    const isDesktop = useGreater('lg')

    if (isDesktop && desktop) {
        return desktop
    }

    return fallback
}

export default HeaderLabelByDevice
