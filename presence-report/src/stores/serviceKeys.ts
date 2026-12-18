import { useStore } from '@nanostores/react'
import { atom } from 'nanostores'

const defaultServiceKeys = ['W', 'O', 'Y', 'V', 'Z', 'S', 'R'] as string[]

export type ServiceKeys = string[]

export const $serviceKeys = atom(defaultServiceKeys)

export const useServiceKeys = () => {
    return useStore($serviceKeys)
}
