import type { SortDirection } from '@tanstack/react-table'

type SortIconProps = {
    value: false | SortDirection
}

export default function SortIcon(props: SortIconProps) {
    return (
        <i
            className={`fa-solid ${props.value ? 'fa-caret-down' : 'fa-sort'} ${props.value === 'desc' ? 'fa-flip-vertical' : undefined} tw-w-3 tw-h-3 dark:tw-text-white`}
        ></i>
    )
}
