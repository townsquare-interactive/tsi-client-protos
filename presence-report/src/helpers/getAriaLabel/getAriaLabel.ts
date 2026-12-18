import getAriaLabelByPattern from '../getAriaLabelByPattern'

const getAriaLabel = <T = string>(label: string | undefined, value: T) => {
    return getAriaLabelByPattern(`The {label} value is ${value}`, label)
}

export default getAriaLabel
