import isValidDate from './isValidDate'

describe('isValidDate helper', () => {
    describe('should be valid', () => {
        it('when passed string in format YYYY/MM/DD', () => {
            expect(isValidDate('2023/01/01')).toBeTruthy()
        })

        it('when passed string in format YYYY/M/D', () => {
            expect(isValidDate('2023/1/1')).toBeTruthy()
        })

        it('when passed string in format YYYY-MM-DD', () => {
            expect(isValidDate('2023-01-01')).toBeTruthy()
        })

        it('when passed string in format YYYY-M-D', () => {
            expect(isValidDate('2023-1-1')).toBeTruthy()
        })

        it('when passed string in format DD/MM/YYYY', () => {
            expect(isValidDate('01/02/2023')).toBeTruthy()
        })

        it('when passed string in format DD/MM/YY', () => {
            expect(isValidDate('01/02/23')).toBeTruthy()
        })

        it('when passed string in format D/M/YYYY', () => {
            expect(isValidDate('1/2/2023')).toBeTruthy()
        })

        it('when passed string in format D/M/YY', () => {
            expect(isValidDate('1/2/23')).toBeTruthy()
        })

        it('when passed string in format DD-MM-YYYY', () => {
            expect(isValidDate('01-02-2023')).toBeTruthy()
        })

        it('when passed string in format DD-MM-YY', () => {
            expect(isValidDate('01-02-23')).toBeTruthy()
        })

        it('when passed string in format D-M-YYYY', () => {
            expect(isValidDate('1/2/2023')).toBeTruthy()
        })

        it('when passed string in format D-M-YY', () => {
            expect(isValidDate('1/2/23')).toBeTruthy()
        })

        it('when passed string in format ISO', () => {
            expect(isValidDate('2023-01-01T00:00:00.000Z')).toBeTruthy()
        })
    })

    describe('should NOT be valid', () => {
        it('when passed incorrect month', () => {
            expect(isValidDate('2023/14/01')).toBeFalsy()
        })

        it('when passed incorrect day', () => {
            expect(isValidDate('2023/01/32')).toBeFalsy()
        })

        it('when passed some string', () => {
            expect(isValidDate('hello world')).toBeFalsy()
        })

        it('when passed boolean', () => {
            expect(isValidDate(true as unknown as string)).toBeFalsy()
        })

        it('when passed number', () => {
            expect(isValidDate(1672606800000 as unknown as string)).toBeFalsy()
        })

        it('when passed null', () => {
            expect(isValidDate(null as unknown as string)).toBeFalsy()
        })

        it('when passed undefined', () => {
            expect(isValidDate(undefined as unknown as string)).toBeFalsy()
        })

        it('when passed object', () => {
            expect(isValidDate({} as unknown as string)).toBeFalsy()
        })

        it('when passed array', () => {
            expect(isValidDate([] as unknown as string)).toBeFalsy()
        })

        it('when passed Date', () => {
            expect(isValidDate(new Date() as unknown as string)).toBeFalsy()
        })
    })
})
