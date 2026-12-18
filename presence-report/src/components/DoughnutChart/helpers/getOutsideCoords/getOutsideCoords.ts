export type Coords = {
    x: number
    y: number
}

export const getOutsideCoords = (startAngle: number, endAngle: number, radius: number): Coords => {
    const angle = startAngle + (endAngle - startAngle) / 2

    const x = Math.cos(angle) + Math.sqrt(radius * radius) * Math.sin(angle)
    const y = Math.sin(angle) - Math.sqrt(radius * radius) * Math.cos(angle)

    return {
        x,
        y,
    }
}
