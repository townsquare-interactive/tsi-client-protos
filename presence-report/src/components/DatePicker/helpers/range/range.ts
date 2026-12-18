import type { DPDayRange, DPReducerState } from '@rehookify/datepicker'

export const isStartRange = (range: DPDayRange) => {
    return range === 'range-start' || range === 'will-be-range-start'
}

export const isEndRange = (range: DPDayRange) => {
    return range === 'range-end' || range === 'will-be-range-end'
}

export const isBetweenRange = (range: DPDayRange) => {
    return range === 'will-be-in-range' || range === 'in-range'
}

export const isInRange = (range: DPDayRange) => {
    return isBetweenRange(range) || isStartRange(range) || isEndRange(range)
}

export const isSingleElementInRange = (state: DPReducerState) => {
    if (!state.focusDate || !state.rangeEnd) {
        return false
    }

    return state.focusDate!.getTime() === state.rangeEnd!.getTime()
}
