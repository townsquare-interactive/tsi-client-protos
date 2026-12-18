export const requiredParamKeys = ['client_id', 'token', 'env', 'period']

export default function validateRequiredParams(searchParams: URLSearchParams) {
    const errors: string[] = []

    requiredParamKeys.forEach((paramKey) => {
        if (!searchParams.has(paramKey)) {
            errors.push(`The "${paramKey}" query param is required`)
        }
    })

    return errors
}
