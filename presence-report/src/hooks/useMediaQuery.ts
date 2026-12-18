import { useEffect, useState } from 'react'

const matchMediaQuery = (query: string) => {
    if (typeof window === 'undefined') {
        return false
    }

    return window.matchMedia(query).matches
}

/**
 * Reactive media query hook that returns the truthy value of the media query.
 *
 * @param {string} query
 * @returns {boolean} boolean value of the query
 *
 * @see https://github.com/heyitsarpit/react-hooks-library/blob/main/packages/core/useMediaQuery/index.ts
 */
export function useMediaQuery(query: string): boolean {
    const [matches, setMatches] = useState(matchMediaQuery(query))

    useEffect(() => {
        const mediaQuery = window.matchMedia(query)

        const handler = (event: MediaQueryListEvent) => {
            setMatches(event.matches)
        }

        mediaQuery.addEventListener('change', handler)

        return () => {
            mediaQuery.removeEventListener('change', handler)
        }
    }, [query])

    return matches
}
