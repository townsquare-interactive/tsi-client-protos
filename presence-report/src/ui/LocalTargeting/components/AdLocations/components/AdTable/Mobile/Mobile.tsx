import { type AdLocationsData } from '../types'

import MobileCard from './MobileCard'

export type AdLocationsMobileProps = {
    data: AdLocationsData[]
    className?: string
    setActiveTooltipIndex: (index: number) => void
}

export default function AdLocationsMobile(props: AdLocationsMobileProps) {
    const { data, setActiveTooltipIndex } = props

    return <MobileCard entities={data} setActiveTooltipIndex={setActiveTooltipIndex} />
}
