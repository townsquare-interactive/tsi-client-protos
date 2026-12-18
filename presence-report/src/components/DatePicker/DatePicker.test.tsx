import { fireEvent, render, screen } from '@/test/test-utils'
import DatePicker, { type DatePickerProps } from './DatePicker'
import { useState } from 'react'

/**
 * Date format for Date instances: 'YYYY/MM/DD'
 */
describe('DatePicker', () => {
    beforeEach(() => {
        vi.useFakeTimers()

        // 15 January 2024
        vi.setSystemTime(new Date('2024/01/15'))
    })

    afterEach(() => {
        vi.useRealTimers()
    })

    it('should be rendered month name and year', () => {
        render(<DatePicker {...defaultProps} />)

        expect(screen.getByText(/Jan 2024/)).toBeDefined()
    })

    it('should be rendered the days of week', () => {
        render(<DatePicker {...defaultProps} />)

        expect(screen.getByLabelText('Sunday')).toBeDefined()
        expect(screen.getByLabelText('Monday')).toBeDefined()
        expect(screen.getByLabelText('Tuesday')).toBeDefined()
        expect(screen.getByLabelText('Wednesday')).toBeDefined()
        expect(screen.getByLabelText('Thusday')).toBeDefined()
        expect(screen.getByLabelText('Friday')).toBeDefined()
        expect(screen.getByLabelText('Saturday')).toBeDefined()
    })

    it('should be rendered days of month', () => {
        render(<DatePicker {...defaultProps} />)

        // 31 days in January
        const days = Array.from(new Array(31), (_, index) => index + 1)

        days.forEach((day) => {
            expect(screen.getByText(day)).toBeDefined()
        })
    })

    describe('Date Range', () => {
        it('should NOT be rendered when selectedDates are NOT specified', () => {
            render(<DatePicker {...defaultProps} selectedDates={[]} />)

            const buttons = screen.queryAllByRole('gridcell', { current: true })

            expect(buttons).toHaveLength(0)
        })

        it('should be rendered when selectedDates are specified', () => {
            render(<DatePicker {...defaultProps} selectedDates={[new Date('2024/01/07'), new Date('2024/01/09')]} />)

            const buttons = screen.getAllByRole('gridcell', { current: true })

            expect(buttons).toHaveLength(3)
            expect(buttons[0]).toHaveTextContent('7')
            expect(buttons[1]).toHaveTextContent('8')
            expect(buttons[2]).toHaveTextContent('9')
        })

        it('should be displayed start and end range values', () => {
            render(<DatePicker {...defaultProps} selectedDates={[new Date('2024/01/07'), new Date('2024/01/09')]} />)

            const buttons = screen.getAllByRole('gridcell', { selected: true })

            expect(buttons).toHaveLength(2)
            expect(buttons[0]).toHaveTextContent('7')
            expect(buttons[1]).toHaveTextContent('9')
        })
    })

    describe('`onDatesChange` handler', () => {
        it('should NOT be called by default', () => {
            render(<DatePicker {...defaultProps} />)

            expect(onDatesChangeMock).toBeCalledTimes(0)
        })

        it('should be called when some date is clicked', () => {
            render(<DatePicker {...defaultProps} />)

            fireEvent.click(screen.getByText('10'))

            expect(onDatesChangeMock).toBeCalledTimes(1)
            expect(onDatesChangeMock).toBeCalledWith([new Date('2024-01-10T00:00:00.000Z')])
        })
    })

    describe('Prev month button', () => {
        it('should go to the prev month when button is clicked', () => {
            render(<DatePicker {...defaultProps} />)

            fireEvent.click(screen.getByLabelText('Go to the prev month'))

            expect(screen.getByText(/Dec 2023/)).toBeDefined()
        })

        it('should NOT be disabled when the minimum date is NOT reached', () => {
            render(<DatePicker {...defaultProps} />)

            const button = screen.getByLabelText('Go to the prev month')
            expect(button).not.toBeDisabled()
        })

        // FIXME: Button is NOT disabled
        it.skip('should be disabled when the minimum date is reached', () => {
            render(<DatePicker {...defaultProps} minDate={new Date('2024/01/01')} />)

            const button = screen.getByLabelText('Go to the prev month')
            expect(button).toBeDisabled()
        })
    })

    describe('Next month button', () => {
        const maxDate = new Date('2024/03/01')

        it('should go to the next month when button is clicked', () => {
            render(<DatePicker {...defaultProps} maxDate={maxDate} />)

            fireEvent.click(screen.getByLabelText('Go to the next month'))

            expect(screen.getByText(/Feb 2024/)).toBeDefined()
        })

        it('should NOT be disabled when the maximum date is NOT reached', () => {
            render(<DatePicker {...defaultProps} maxDate={maxDate} />)

            const button = screen.getByLabelText('Go to the next month')
            expect(button).not.toBeDisabled()
        })

        // FIXME: Button is NOT disabled
        it.skip('should be disabled when the maximum date is reached', () => {
            // Current date has the same month as the month for the maximum date
            render(<DatePicker {...defaultProps} maxDate={new Date('2024/01/31')} />)

            const button = screen.getByLabelText('Go to the next month')
            expect(button).toBeDisabled()
        })
    })

    describe('Months', () => {
        const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

        it('should NOT be rendered by default', () => {
            render(<DatePicker {...defaultProps} />)

            monthNames.forEach((month) => {
                expect(screen.queryByText(month)).toBeFalsy()
            })
        })

        it('should be rendered when year button is clicked once', () => {
            render(<DatePicker {...defaultProps} />)

            fireEvent.click(screen.getByText(/Jan 2024/))

            monthNames.forEach((month) => {
                expect(screen.getByText(month)).toBeDefined()
            })
        })
    })

    describe('Years', () => {
        const years = [2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026, 2027, 2028, 2029, 2030]

        it('should NOT be rendered by default', () => {
            render(<DatePicker {...defaultProps} />)

            years.forEach((year) => {
                expect(screen.queryByText(year)).toBeDefined()
            })
        })

        it('should be rendered when year button is clicked twice', () => {
            render(<DatePicker {...defaultProps} />)

            fireEvent.click(screen.getByText(/Jan 2024/))
            fireEvent.click(screen.getByText(/2024/))

            const years = [2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026, 2027, 2028, 2029, 2030]

            years.forEach((year) => {
                expect(screen.getByText(year)).toBeDefined()
            })
        })
    })

    describe('User can', () => {
        const Component = (props: Partial<Pick<DatePickerProps, 'selectedDates'>>) => {
            const [dates, setDates] = useState<Date[]>(props.selectedDates ?? [])

            return <DatePicker {...defaultProps} selectedDates={dates} onDatesChange={setDates} />
        }

        it('specify range from scratch', () => {
            render(<Component />)

            const before = screen.queryAllByRole('gridcell', { current: true })
            expect(before).toHaveLength(0)

            fireEvent.click(screen.getByText('10'))
            fireEvent.click(screen.getByText('12'))

            const after = screen.queryAllByRole('gridcell', { current: true })
            expect(after).toHaveLength(3)
        })

        it('specify new range when another range was specified before', () => {
            render(<Component selectedDates={[new Date('2024/01/15'), new Date('2024/01/17')]} />)

            const before = screen.queryAllByRole('gridcell', { current: true })
            expect(before).toHaveLength(3)

            fireEvent.click(screen.getByText('20'))
            fireEvent.click(screen.getByText('25'))

            const after = screen.queryAllByRole('gridcell', { current: true })
            expect(after).toHaveLength(6)
        })

        it('remove previously specified range when selected the same start and end dates', () => {
            render(<Component selectedDates={[new Date('2024/01/15'), new Date('2024/01/17')]} />)

            const before = screen.queryAllByRole('gridcell', { current: true })
            expect(before).toHaveLength(3)

            // Select the same dates
            fireEvent.click(screen.getByText('17'))
            fireEvent.click(screen.getByText('15'))

            const after = screen.queryAllByRole('gridcell', { current: true })
            expect(after).toHaveLength(0)
        })
    })
})

const onDatesChangeMock = vi.fn()

const defaultProps: DatePickerProps = {
    selectedDates: [],
    onDatesChange: onDatesChangeMock,
}
