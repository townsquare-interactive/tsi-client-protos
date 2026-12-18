import Link from '@/components/Link'
import LogoSVG from '@/svgs/logo'
import clsx from 'clsx'
import type { ComponentProps } from 'react'

export default function Logo(props: ComponentProps<'svg'>) {
    return (
        <Link href="/">
            <LogoSVG {...props} className={clsx('tw-w-[130px] tw-h-[26px] xl:tw-w-[180px] xl:tw-h-[36px]', props.className)} />
        </Link>
    )
}
