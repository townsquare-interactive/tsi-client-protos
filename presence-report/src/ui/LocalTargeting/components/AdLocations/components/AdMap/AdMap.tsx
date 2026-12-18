import { MapContainer, TileLayer, Marker, CircleMarker, type MapContainerProps } from 'react-leaflet'
import { Icon, type LatLngTuple } from 'leaflet'
import Bounds from './components/Bounds'

import 'leaflet/dist/leaflet.css'

export type AdMapProps = MapContainerProps & {
    centerCoords: LatLngTuple
    coords: LatLngTuple[]
    activeTooltipIndex: number
    setActiveTooltipIndex: (index: number) => void
}

export default function ApMap(props: AdMapProps) {
    const { coords, centerCoords, activeTooltipIndex, setActiveTooltipIndex, ...rest } = props

    const customIcon = new Icon({
        iconUrl: 'location-dot.svg',
        iconSize: [32, 32],
    })

    return (
        <div className="tw-h-[375px] md:tw-h-[425px] lg:tw-h-full">
            <MapContainer
                attributionControl={false}
                center={centerCoords}
                zoomControl={false}
                scrollWheelZoom={false}
                dragging={false}
                zoom={12}
                {...rest}
                className="tw-h-full !tw-z-0"
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
                />
                {coords.map((coord, index) => (
                    <div key={index}>
                        {activeTooltipIndex === index && (
                            <CircleMarker center={coord} radius={38} fillColor="#4CB6E4" color="#177097" weight={1.5} fillOpacity={0.2} opacity={0.8} />
                        )}
                        <Marker
                            position={coord}
                            icon={customIcon}
                            opacity={activeTooltipIndex === index ? 1 : 0.2}
                            eventHandlers={{
                                mouseover: () => setActiveTooltipIndex(index),
                                mouseout: () => setActiveTooltipIndex(-1),
                                click: () => setActiveTooltipIndex(index),
                            }}
                        />
                    </div>
                ))}
                <Bounds coords={coords} />
            </MapContainer>
        </div>
    )
}
