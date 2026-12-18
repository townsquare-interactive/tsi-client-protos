import { useMediaQuery } from './useMediaQuery'

const query = '(prefers-color-scheme: dark)'

export const useIsDarkMode = () => {
    return useMediaQuery(query)
}
