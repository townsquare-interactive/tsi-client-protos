export type NormalizeValue = number | 'N/A' | unknown

const normalizeNumber = (value: NormalizeValue, options?: Intl.NumberFormatOptions) => {
    /**
     * We have to display N/A label if we got such a label from backend side.
     *
     */
    if (value === 'N/A') {
        return 'N/A'
    }

    /**
     * Try to always display a number in another cases
     *
     * This will help us avoid situations where `NaN` is displayed instead of a number
     * For example, when backend did NOT send a required field
     *
     * See this thread: https://tsmproducts.slack.com/archives/C067SJSDPJR/p1701968843957989
     */
    if (typeof value !== 'number') {
        value = 0
    }

    return new Intl.NumberFormat('en-US', options).format(value as number)
}

export default normalizeNumber
