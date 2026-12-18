import validateRequiredParams from '.'

describe('validateRequiredParams', () => {
    it('should return errors for each missing required params', () => {
        const result = validateRequiredParams(new URLSearchParams())

        expect(result).toStrictEqual([
            'The "client_id" query param is required',
            'The "token" query param is required',
            'The "env" query param is required',
            'The "period" query param is required',
        ])
    })

    it('should return errors only for missing required params', () => {
        const result = validateRequiredParams(
            new URLSearchParams({
                client_id: 'client_id',
                token: 'token',
                period: '30d',
            })
        )

        expect(result).toStrictEqual(['The "env" query param is required'])
    })
})
