import clsx from 'clsx'
import type { ComponentPropsWithRef } from 'react'

export type CardContainerProps = ComponentPropsWithRef<'div'>

export default function CardContainer(props: CardContainerProps) {
    return <div {...props} className={clsx('tw-bg-white dark:tw-bg-slate-900 tw-rounded-lg tw-shadow-md tw-flex tw-grow tw-flex-col', props.className)} />
}
