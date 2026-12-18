import { useState } from 'react'
import Card from '@/components/Card'
import AdTable, { type AdLocationsData as AdLocationsData } from './components/AdTable'
import { useGreater } from '@/hooks/useBreakpoint'
// import AdMap from './components/AdMap/AdMap'

export type AdLocationsProps = {
    data: AdLocationsData[]
}

export default function AdLocations(props: AdLocationsProps) {
    const { data } = props
    const [_activeTooltipIndex, setActiveTooltipIndex] = useState(0)
    const isTabletOrDesktop = useGreater('md')
    // const coords = data.map((location) => [location.lat, location.lon] as [number, number])

    return (
        <Card.Container className="tw-overflow-hidden">
            {isTabletOrDesktop ? (
                <AdTable.Desktop data={data} setActiveTooltipIndex={setActiveTooltipIndex} />
            ) : (
                <AdTable.Mobile data={data} setActiveTooltipIndex={setActiveTooltipIndex} />
            )}
        </Card.Container>
    )

    // return (
    //     <Card.Container className="tw-overflow-hidden">
    //         <div className="tw-flex tw-flex-col lg:tw-flex-row">
    //             <div className="tw-basis-full lg:tw-basis-1/2 lg:tw-order-last">
    //                 <AdMap
    //                     centerCoords={[43.610326, -116.200344]}
    //                     coords={coords}
    //                     activeTooltipIndex={activeTooltipIndex}
    //                     setActiveTooltipIndex={setActiveTooltipIndex}
    //                 />
    //             </div>

    //             <div className="tw-flex-1 md:tw-hidden">
    //                 <AdTable.Mobile data={data} setActiveTooltipIndex={setActiveTooltipIndex} />
    //             </div>
    //             <div className="tw-hidden md:tw-flex md:tw-flex-1">
    //                 <AdTable.Desktop data={data} setActiveTooltipIndex={setActiveTooltipIndex} />
    //             </div>
    //         </div>
    //     </Card.Container>
    // )
}
