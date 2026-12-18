import { useStore } from '@nanostores/react'
import { atom } from 'nanostores'

export type Client = {
    gpId: string | null
    businessName: string | null
}

export const defaultClientState: Client = {
    gpId: null,
    businessName: null,
}

export const $client = atom(defaultClientState)

export const useClient = () => {
    return useStore($client)
}
