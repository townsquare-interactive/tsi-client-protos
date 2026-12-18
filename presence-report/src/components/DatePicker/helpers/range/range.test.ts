import type { DPReducerState } from '@rehookify/datepicker'
import { isBetweenRange, isEndRange, isInRange, isSingleElementInRange, isStartRange } from './range'

describe('isStartRange', () => {
    it('should return true for `range-start`', () => {
        expect(isStartRange('range-start')).toBe(true)
    })

    it('should return true for `will-be-range-start', () => {
        expect(isStartRange('will-be-range-start')).toBe(true)
    })

    it('should return false for other ranges', () => {
        expect(isStartRange('in-range')).toBe(false)
        expect(isStartRange('range-end')).toBe(false)
        expect(isStartRange('range-start range-end')).toBe(false)
        expect(isStartRange('will-be-in-range')).toBe(false)
        expect(isStartRange('will-be-range-end')).toBe(false)
    })
})

describe('isEndRange', () => {
    it('should return true for `range-end`', () => {
        expect(isEndRange('range-end')).toBe(true)
    })

    it('should return true for `will-be-range-end', () => {
        expect(isEndRange('will-be-range-end')).toBe(true)
    })

    it('should return false for other ranges', () => {
        expect(isEndRange('in-range')).toBe(false)
        expect(isEndRange('range-start')).toBe(false)
        expect(isEndRange('range-start range-end')).toBe(false)
        expect(isEndRange('will-be-in-range')).toBe(false)
        expect(isEndRange('will-be-range-start')).toBe(false)
    })
})

describe('isBetweenRange', () => {
    it('should return true for `will-be-in-range`', () => {
        expect(isBetweenRange('will-be-in-range')).toBe(true)
    })

    it('should return true for `in-range', () => {
        expect(isBetweenRange('in-range')).toBe(true)
    })

    it('should return false for other ranges', () => {
        expect(isBetweenRange('range-end')).toBe(false)
        expect(isBetweenRange('range-start')).toBe(false)
        expect(isBetweenRange('range-start range-end')).toBe(false)
        expect(isBetweenRange('will-be-range-end')).toBe(false)
        expect(isBetweenRange('will-be-range-start')).toBe(false)
    })
})

describe('isInRange', () => {
    it('should return true for `range-start`', () => {
        expect(isInRange('range-start')).toBe(true)
    })

    it('should return true for `will-be-range-start', () => {
        expect(isInRange('will-be-range-start')).toBe(true)
    })

    it('should return true for `range-end', () => {
        expect(isInRange('range-end')).toBe(true)
    })

    it('should return true for `will-be-range-end', () => {
        expect(isInRange('will-be-range-end')).toBe(true)
    })

    it('should return true for `will-be-in-range', () => {
        expect(isInRange('will-be-in-range')).toBe(true)
    })

    it('should return true for `in-range', () => {
        expect(isInRange('in-range')).toBe(true)
    })

    it('should return false for `range-start range-end`', () => {
        expect(isInRange('range-start range-end')).toBe(false)
    })
})

describe('isSingleElementInRange', () => {
    const state: DPReducerState = {
        offsetYear: 2020,
        offsetDate: new Date('01/05/2024'),
        focusDate: new Date('01/01/2024'),
        rangeEnd: new Date('01/01/2024'),
    }

    it('should return true when `focusDate` and `rangeEnd` are the same dates', () => {
        expect(isSingleElementInRange(state)).toBe(true)
    })

    it('should return false when `focusDate` and `rangeEnd` are the different dates', () => {
        const result = isSingleElementInRange({
            ...state,
            rangeEnd: new Date('01/02/2024'),
        })

        expect(result).toBe(false)
    })

    it('should return false when `focusDate` is NOT specified', () => {
        const result = isSingleElementInRange({
            ...state,
            focusDate: undefined,
        })

        expect(result).toBe(false)
    })

    it('should return false when `rangeEnd` is NOT specified', () => {
        const result = isSingleElementInRange({
            ...state,
            rangeEnd: null,
        })

        expect(result).toBe(false)
    })
})
