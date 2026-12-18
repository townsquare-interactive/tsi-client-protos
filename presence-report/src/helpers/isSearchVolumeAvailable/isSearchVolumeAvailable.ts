const isSearchVolumeAvailable = (value: number | null) => {
    return value !== null && value > 0
}

export default isSearchVolumeAvailable
