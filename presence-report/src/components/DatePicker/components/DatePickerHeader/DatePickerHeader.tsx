import type { ComponentProps } from 'react'
import DatePickerButton from '../DatePickerButton'
import Button from '@/components/Button'

export interface DatePickerHeaderProps {
    leftButtonProps?: ComponentProps<'button'>
    rightButtonProps?: ComponentProps<'button'>
    label: string
    onHeaderClick?: () => void
}

export default function DatePickerHeader(props: DatePickerHeaderProps) {
    const { label, leftButtonProps = {}, rightButtonProps = {}, onHeaderClick } = props

    return (
        <div className="tw-flex tw-justify-between tw-items-center tw-mb-4">
            <DatePickerButton position="left" {...leftButtonProps} aria-label="Go to the prev month" />

            <Button variant="secondary" type="ghost" className="tw-font-bold tw-text-sm tw-text-slate-900" disabled={!onHeaderClick} onClick={onHeaderClick}>
                {label}
            </Button>

            <DatePickerButton position="right" {...rightButtonProps} aria-label="Go to the next month" />
        </div>
    )
}
