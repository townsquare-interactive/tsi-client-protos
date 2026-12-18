const normalizeDate = (date: Date, options?: Intl.DateTimeFormatOptions) => {
    return date.toLocaleDateString('en-US', options)
}

export default normalizeDate
