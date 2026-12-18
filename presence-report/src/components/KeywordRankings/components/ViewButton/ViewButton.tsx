import clsx from 'clsx'

type ViewButtonProps = {
    className?: string
    iconClassName?: string
    onClick: () => void
}

export default function ViewButton(props: ViewButtonProps) {
    const { className, iconClassName, onClick } = props

    return (
        <button
            className={clsx(
                'tw-flex tw-justify-center tw-items-center tw-rounded-full tw-size-6 tw-text-white tw-bg-orange-500 tw-shadow-md tw-shadow-[#FDE5C8] dark:tw-shadow-[#641F00]',
                className
            )}
            onClick={onClick}
        >
            <i data-testid="eye-icon" className={`fa-solid fa-eye ${clsx('tw-w-4 tw-text-white dark:tw-text-slate-900', iconClassName)}`}></i>
        </button>
    )
}
