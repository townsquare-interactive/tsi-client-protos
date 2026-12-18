import { render, screen } from '@/test/test-utils'
import DeviceDetails, { type DeviceDetailsProps } from './DeviceDetails'

describe('DeviceDetails', () => {
    it('should render label', () => {
        render(<DeviceDetails {...defaultProps} />)

        expect(screen.getByText('Label')).toBeInTheDocument()
    })

    it('should page views', () => {
        render(<DeviceDetails {...defaultProps} />)

        expect(screen.getByText('50')).toBeInTheDocument()
        expect(screen.getByText('100%')).toBeInTheDocument()
    })
})

const defaultProps: DeviceDetailsProps = {
    label: 'Label',
    pageViews: {
        sum: '50',
        percent: '100%',
    },
}
