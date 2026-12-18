import { useContextYears, useContextYearsPropGetters } from '@rehookify/datepicker'
import Button from '@/components/Button'
import type { MouseEvent } from 'react'
import DatePickerHeader from '../DatePickerHeader'

interface DatePickerYearsProps {
    onSelected: () => void
}

export default function DatePickerYears(props: DatePickerYearsProps) {
    const { onSelected } = props
    const { years } = useContextYears()
    const { yearButton, previousYearsButton, nextYearsButton } = useContextYearsPropGetters()

    const headerLabel = `${years[0].year} - ${years[years.length - 1].year}`

    return (
        <>
            <DatePickerHeader label={headerLabel} leftButtonProps={previousYearsButton()} rightButtonProps={nextYearsButton()} />

            <div className="tw-grid tw-grid-cols-3 tw-gap-3">
                {years.map((y) => {
                    const buttonProps = yearButton(y)

                    return (
                        <Button
                            variant="secondary"
                            type="ghost"
                            key={y.$date.toString()}
                            className="tw-text-base tw-h-10"
                            {...buttonProps}
                            onClick={(event: MouseEvent<HTMLElement>) => {
                                buttonProps.onClick?.(event)
                                onSelected()
                            }}
                        >
                            {y.year}
                        </Button>
                    )
                })}
            </div>
        </>
    )
}
