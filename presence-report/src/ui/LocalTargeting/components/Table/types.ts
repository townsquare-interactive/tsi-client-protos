import type { TableOptions } from '@tanstack/react-table'

export type TableProps<D extends Record<string, any>> = Pick<TableOptions<D>, 'columns' | 'data'> & {
    className?: string
    activeTooltip?: boolean
    setActiveTooltipIndex: (index: number) => void
}
