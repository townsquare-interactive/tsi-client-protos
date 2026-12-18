import { createContext, useContext, useState, type ReactNode } from 'react'

export type SelectedTargetingTab = (typeof TARGETING_TABS)[keyof typeof TARGETING_TABS]

export const TARGETING_TABS = {
    GEOTARGETING: 'geotargeting',
    RETARGETING: 'retargeting',
} as const

const TargetingTabContext = createContext<{
    targetingType: SelectedTargetingTab
    setTargetingType: (type: SelectedTargetingTab) => void
}>({
    targetingType: TARGETING_TABS.GEOTARGETING,
    setTargetingType: () => {},
})

export const useTargeting = () => useContext(TargetingTabContext)

interface TargetingProviderProps {
    defaultTab: SelectedTargetingTab
    children: ReactNode
}

export default function TargetingProvider(props: TargetingProviderProps) {
    const { children, defaultTab } = props
    const [targetingType, setTargetingType] = useState<SelectedTargetingTab>(defaultTab)

    return <TargetingTabContext.Provider value={{ targetingType, setTargetingType }}>{children}</TargetingTabContext.Provider>
}
