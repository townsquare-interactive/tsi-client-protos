/* eslint-disable react-hooks/rules-of-hooks */
// Inspired by https://github.com/heyitsarpit/react-hooks-library/blob/main/packages/core/BreakPointHooks/index.ts
import theme from 'tailwindcss/defaultTheme'
import { useMediaQuery } from './useMediaQuery'

type TailwindTheme = typeof theme
type BreakPoints = keyof TailwindTheme['screens']

// Extract breakpoints from Tailwind
const breakpoints = Object.entries(theme.screens).reduce(
    (acc, [key, value]) => {
        return {
            ...acc,
            [key]: parseInt(value, 10),
        }
    },
    {} as Record<BreakPoints, number>
)

export const useGreater = (k: BreakPoints) => {
    const query = `(min-width: ${breakpoints[k]}px)`

    return useMediaQuery(query)
}
