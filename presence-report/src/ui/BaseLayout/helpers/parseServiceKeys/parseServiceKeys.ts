import type { ServiceKeys } from '@/stores/serviceKeys'

export default function parseServiceKeys(value: string) {
    if (typeof value === 'string' && value !== '') {
        return value.toUpperCase().split('') as unknown as ServiceKeys
    }

    return null
}
