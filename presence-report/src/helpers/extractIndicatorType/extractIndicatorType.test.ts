import extractIndicatorType from './extractIndicatorType'

describe('extractIndicatorType', () => {
    it('should return `up` for `1`', () => {
        expect(extractIndicatorType(1)).toEqual('up')
    })

    it('should return `down` for `0`', () => {
        expect(extractIndicatorType(0)).toEqual('down')
    })

    it('should return `no-change` for all other values', () => {
        expect(extractIndicatorType(-1)).toEqual('no-change')
    })
})
