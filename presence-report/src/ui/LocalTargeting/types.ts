import type { TooltipEntity } from '@/components/Section/types'
import type { SelectedTargetingTab } from './contexts/TargetingTypeContext'

export type SectionPayloadByTargetingType = Record<
    SelectedTargetingTab,
    {
        title: string
        tooltip?: TooltipEntity
    }
>
