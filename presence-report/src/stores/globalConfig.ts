import { useStore } from '@nanostores/react'
import { atom } from 'nanostores'

export type GlobalConfig = {
    hasKeyPhrases: boolean
}

export const defaultGlobalConfigState: GlobalConfig = {
    hasKeyPhrases: false,
}

export const $globalConfig = atom(defaultGlobalConfigState)

export const useGlobalConfig = () => {
    return useStore($globalConfig)
}
