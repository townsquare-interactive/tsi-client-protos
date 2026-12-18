const objToString = <T extends Record<string, string>>(object: T) => Object.entries(object).toString()

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const isEqual = <T extends Record<any, any>>(value: T, other: T) => {
    return objToString(value) === objToString(other)
}

export default isEqual
