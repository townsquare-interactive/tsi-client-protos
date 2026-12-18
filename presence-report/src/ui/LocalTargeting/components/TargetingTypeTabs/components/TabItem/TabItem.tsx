export type TabItemProps = {
    label: string
    isSelected: boolean
    onClick: () => void
}

export default function TabItem(props: TabItemProps) {
    const { label, onClick, isSelected } = props
    return (
        <li className="tw-flex-1">
            <button
                className={`tw-w-full tw-rounded-full tw-text-primary-800 dark:tw-text-primary-200 md:tw-text-lg tw-font-semibold tw-tracking-wide tw-px-6 tw-py-2 md:tw-py-3 ${isSelected ? 'tw-bg-primary-500 dark:tw-bg-primary-400 !tw-text-white dark:!tw-text-slate-950' : ''}`}
                onClick={onClick}
            >
                {label}
            </button>
        </li>
    )
}
