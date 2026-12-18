import { isAfter, isBefore, beforeMinDate, afterMaxDate } from './compareDates'

describe('isBefore', () => {
    it('should return true if d1 is before d2', () => {
        const d1 = new Date('2024-01-01T00:00:00.000Z')
        const d2 = new Date('2024-02-02T00:00:00.000Z')

        expect(isBefore(d1, d2)).toBe(true)
    })

    it('should return false if d1 is equal to d2', () => {
        const d1 = new Date('2024-01-01T00:00:00.000Z')
        const d2 = new Date('2024-01-01T00:00:00.000Z')

        expect(isBefore(d1, d2)).toBe(false)
    })

    it('should return false if d1 is after d2', () => {
        const d1 = new Date('2024-03-03T00:00:00.000Z')
        const d2 = new Date('2024-01-01T00:00:00.000Z')

        expect(isBefore(d1, d2)).toBe(false)
    })
})

describe('isAfter', () => {
    it('should return true if d1 is after d2', () => {
        const d1 = new Date('2024-02-02T00:00:00.000Z')
        const d2 = new Date('2024-01-01T00:00:00.000Z')

        expect(isAfter(d1, d2)).toBe(true)
    })

    it('should return false if d1 is equal to d2', () => {
        const d1 = new Date('2024-01-01T00:00:00.000Z')
        const d2 = new Date('2024-01-01T00:00:00.000Z')

        expect(isBefore(d1, d2)).toBe(false)
    })

    it('should return false if d1 is before d2', () => {
        const d1 = new Date('2024-03-03T00:00:00.000Z')
        const d2 = new Date('2024-01-01T00:00:00.000Z')

        expect(isBefore(d1, d2)).toBe(false)
    })
})

describe('beforeMinDate', () => {
    it('should return true if date is before minDate', () => {
        const date = new Date('2024-01-01T00:00:00.000Z')
        const minDate = new Date('2024-02-02T00:00:00.000Z')

        expect(beforeMinDate(date, minDate)).toBe(true)
    })

    it('should return false if date is equal minDate', () => {
        const date = new Date('2024-01-01T00:00:00.000Z')
        const minDate = new Date('2024-01-01T00:00:00.000Z')

        expect(beforeMinDate(date, minDate)).toBe(false)
    })

    it('should return false if date is after minDate', () => {
        const date = new Date('2024-02-02T00:00:00.000Z')
        const minDate = new Date('2024-01-01T00:00:00.000Z')

        expect(beforeMinDate(date, minDate)).toBe(false)
    })

    it('should return false if minDate is NOT specified', () => {
        const date = new Date('2024-02-02T00:00:00.000Z')

        expect(beforeMinDate(date)).toBe(false)
        expect(beforeMinDate(date, undefined)).toBe(false)
    })
})

describe('afterMaxDate', () => {
    it('should return true if date is before maxDate', () => {
        const date = new Date('2024-02-02T00:00:00.000Z')
        const maxDate = new Date('2024-01-01T00:00:00.000Z')

        expect(afterMaxDate(date, maxDate)).toBe(true)
    })

    it('should return false if date is equal maxDate', () => {
        const date = new Date('2024-01-01T00:00:00.000Z')
        const maxDate = new Date('2024-01-01T00:00:00.000Z')

        expect(afterMaxDate(date, maxDate)).toBe(false)
    })

    it('should return true if date is after maxDate', () => {
        const date = new Date('2024-02-02T00:00:00.000Z')
        const maxDate = new Date('2024-01-01T00:00:00.000Z')

        expect(afterMaxDate(date, maxDate)).toBe(true)
    })

    it('should return true if maxDate is NOT specified', () => {
        const date = new Date('2024-02-02T00:00:00.000Z')

        expect(afterMaxDate(date)).toBe(false)
        expect(afterMaxDate(date, undefined)).toBe(false)
    })
})
