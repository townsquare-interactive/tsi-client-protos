import normalizeDate from './normalizeDate'

// Normalized Date Format - MM/DD/YYYY
describe('normalizeDate', () => {
    it('should normalize date to en-US format', () => {
        expect(normalizeDate(new Date('01/01/2024'))).toBe('1/1/2024')
        expect(normalizeDate(new Date('12/01/2024'))).toBe('12/1/2024')
        expect(normalizeDate(new Date('2024-12-01T00:00:00.000Z'))).toBe('12/1/2024')

        // YYYY-MM-DD
        expect(normalizeDate(new Date('2024-02-01'))).toBe('2/1/2024')

        // YYYY/MM/DD
        expect(normalizeDate(new Date('2024/02/01'))).toBe('2/1/2024')
    })
})
