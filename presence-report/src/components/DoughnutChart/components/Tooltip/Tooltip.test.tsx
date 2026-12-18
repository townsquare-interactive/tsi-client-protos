import { render } from '@testing-library/react'
import type { TooltipProps } from './Tooltip'
import Tooltip from './Tooltip'
import { screen } from '@/test/test-utils'

describe('Tooltip', () => {
    it('should render labels', () => {
        render(<Tooltip {...defaultProps} />)

        expect(screen.getByText('Field One')).toBeInTheDocument()
        expect(screen.getByText('Field Value 1')).toBeInTheDocument()

        expect(screen.getByText('Field Two')).toBeInTheDocument()
        expect(screen.getByText('Field Value 2')).toBeInTheDocument()

        expect(screen.getByText('Field Three')).toBeInTheDocument()
        expect(screen.getByText('Field Value 3')).toBeInTheDocument()
    })

    it('should apply formatter for value when it is passsed', () => {
        render(
            <Tooltip
                {...defaultProps}
                labels={[
                    { label: 'Field One', key: 'field1' },
                    { label: 'Field Two', key: 'field2', formatter: () => 'Formatted Value' },
                ]}
            />
        )

        expect(screen.getByText('Field One')).toBeInTheDocument()
        expect(screen.getByText('Field Value 1')).toBeInTheDocument()

        expect(screen.getByText('Field Two')).toBeInTheDocument()
        expect(screen.getByText('Formatted Value')).toBeInTheDocument()
    })
})

const defaultProps: TooltipProps = {
    viewBoxSize: 300,
    coords: {
        x: 0,
        y: 0,
    },
    segmentIndex: 0,
    segment: {
        color: 'red',
        field1: 'Field Value 1',
        field2: 'Field Value 2',
        field3: 'Field Value 3',
    },
    labels: [
        { label: 'Field One', key: 'field1' },
        { label: 'Field Two', key: 'field2' },
        { label: 'Field Three', key: 'field3' },
    ],
}
