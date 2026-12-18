import { createContext, useContext, type PropsWithChildren } from 'react'

type PathnameProviderProps = PropsWithChildren & {
    value: string
}

const Context = createContext<string | null>(null)

export const PathnameProvider = (props: PathnameProviderProps) => {
    return <Context.Provider value={props.value}>{props.children}</Context.Provider>
}

export const usePathname = () => {
    return useContext(Context)
}
