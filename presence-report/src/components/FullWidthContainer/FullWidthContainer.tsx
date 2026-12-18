import clsx from 'clsx'
import type { ComponentProps } from 'react'

export default function FullWidthContainer(props: ComponentProps<'div'>) {
    return <div {...props} className={clsx('tw-relative tw-inset-x-1/2 tw-w-screen tw-max-w-[100vw] tw-mx-[-50vw]', props.className)} />
}
