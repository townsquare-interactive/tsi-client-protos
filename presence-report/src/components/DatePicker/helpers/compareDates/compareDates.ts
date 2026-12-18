export const isBefore = (d1: Date, d2: Date): boolean => d1 < d2
export const isAfter = (d1: Date, d2: Date): boolean => d1 > d2

export const beforeMinDate = (date: Date, minDate?: Date): boolean => !!minDate && isBefore(date, minDate)
export const afterMaxDate = (date: Date, maxDate?: Date): boolean => !!maxDate && isAfter(date, maxDate)
