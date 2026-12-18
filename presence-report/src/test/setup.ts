import { $features } from '@/stores/features'
import { $serviceKeys } from '@/stores/serviceKeys'
import '@testing-library/jest-dom'
import { cleanStores, keepMount } from 'nanostores'
import ResizeObserver from 'resize-observer-polyfill'

vi.stubGlobal('ResizeObserver', ResizeObserver)

beforeEach(() => {
    keepMount($features)
    keepMount($serviceKeys)
})

afterEach(() => {
    cleanStores($features)
    cleanStores($serviceKeys)
})
