import clsx from 'clsx'
import type { ComponentProps, PropsWithChildren } from 'react'

const Container = (props: ComponentProps<'div'>) => {
    return (
        <div
            {...props}
            className={clsx(
                'tw-flex tw-flex-1 tw-flex-col tw-px-2 tw-py-1 tw-border tw-border-slate-100 dark:tw-border-slate-950 tw-rounded tw-text-center tw-space-y-1',
                props.className
            )}
        />
    )
}

const Title = (props: PropsWithChildren) => {
    return <p className="tw-font-normal tw-text-slate-600 dark:tw-text-slate-300 tw-text-3xs">{props.children}</p>
}

const Text = (props: ComponentProps<'p'>) => {
    return <p {...props} className={clsx('tw-font-semibold tw-text-2xs tw-text-slate-600 dark:tw-text-slate-300', props.className)} />
}

export default {
    Container,
    Title,
    Text,
}
