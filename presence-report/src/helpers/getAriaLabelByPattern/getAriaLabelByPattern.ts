const getAriaLabelByPattern = (pattern: string, label?: string) => {
    if (!label) {
        return undefined
    }

    const normalized = label.toLowerCase()
    const text = pattern.replace('{label}', normalized)

    return text
}

export default getAriaLabelByPattern
