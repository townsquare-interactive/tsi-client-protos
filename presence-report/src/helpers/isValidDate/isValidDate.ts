const isValidDate = (date: string) => {
    // We support only string
    if (typeof date !== 'string') {
        return false
    }

    const timestamp = Date.parse(date)

    return !isNaN(timestamp)
}

export default isValidDate
