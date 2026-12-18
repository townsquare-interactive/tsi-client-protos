import { useIsDarkMode } from '@/hooks/useIsDarkMode'
import TableCell, { type TableCellProps } from './TableCell'

export type TableCellColorProps = TableCellProps & {
    color: {
        dark: string
        light: string
    }
}

export default function TableCellColor(props: TableCellColorProps) {
    const { color, ...rest } = props
    const isDarkMode = useIsDarkMode()
    const backgroundColor = isDarkMode ? color.dark : color.light

    return (
        <div className="tw-flex tw-items-center tw-text-left">
            <div className="tw-size-2 md:tw-size-3.5 tw-rounded-full tw-mx-2.5 md:tw-mx-3.5" style={{ backgroundColor }} />
            <TableCell {...rest} />
        </div>
    )
}
