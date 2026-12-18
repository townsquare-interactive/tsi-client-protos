import { useEffect } from 'react'
import { useMap } from 'react-leaflet'
import L, { type LatLngTuple } from 'leaflet'

type BoundsProps = {
    coords: LatLngTuple[]
}

export default function Bounds(props: BoundsProps) {
    const { coords } = props
    const map = useMap()
    const group = L.featureGroup()

    useEffect(() => {
        if (!map) return

        group.clearLayers()

        coords.forEach((marker) => group.addLayer(L.marker(marker)))

        map.fitBounds(group.getBounds())
    }, [map, coords])

    return null
}
