const normalizeString = (value: string, fallback = 'N/A') => {
    if (typeof value !== 'string' || value.length === 0) {
        value = fallback
    }

    return value
}

export default normalizeString
