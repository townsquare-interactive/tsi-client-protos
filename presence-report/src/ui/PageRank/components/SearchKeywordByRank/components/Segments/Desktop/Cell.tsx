import clsx from 'clsx'
import type { ComponentPropsWithoutRef, ElementType } from 'react'

export type CellProps<T extends ElementType> = ComponentPropsWithoutRef<T> & {
    as?: T
}

export default function Cell<T extends ElementType>(props: CellProps<T>) {
    const { as: Component = 'div', ...rest } = props

    return <Component {...rest} className={clsx('tw-px-4 tw-py-3 lg:tw-px-6 lg:tw-py-5', rest.className)} />
}
