import { type PropsWithChildren } from 'react'

export type TableCellProps = PropsWithChildren<{
    cellValue: string | number
    hasIcon?: boolean
    iconColor?: {
        dark: string
        light: string
    }
    className?: string
}>

export default function TableCell(props: TableCellProps) {
    const { cellValue, className, children } = props

    return (
        <div className={`tw-text-xs md:tw-text-sm tw-text-base-800 tw-tracking-wide tw-py-1 tw-px-2 dark:tw-text-base-400 ${className}`}>
            {cellValue}
            {children}
        </div>
    )
}
