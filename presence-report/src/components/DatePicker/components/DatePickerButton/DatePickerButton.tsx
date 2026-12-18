import type { ComponentProps } from 'react'
import clsx from 'clsx'
import Button from '@/components/Button'

interface DatePickerButtonProps extends Omit<ComponentProps<'button'>, 'type'> {
    position: 'left' | 'right'
}

export default function DatePickerButton(props: DatePickerButtonProps) {
    const { position, ...rest } = props

    return (
        <Button
            variant="secondary"
            type="ghost"
            className={clsx('tw-w-8 tw-h-8 tw-text-slate-400', {
                'tw-opacity-30': rest.disabled,
            })}
            {...rest}
        >
            {position === 'left' ? (
                <i data-testid="chevron-left" className="fa-solid fa-chevron-left"></i>
            ) : (
                <i data-testid="chevron-right" className="fa-solid fa-chevron-right"></i>
            )}
        </Button>
    )
}
