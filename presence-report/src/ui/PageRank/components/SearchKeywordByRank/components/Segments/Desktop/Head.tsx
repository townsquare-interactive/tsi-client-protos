import Cell, { type CellProps } from './Cell'

export default function Head(props: CellProps<'td'>) {
    return <Cell as="div" {...props} />
}
