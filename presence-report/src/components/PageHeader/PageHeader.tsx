import clsx from 'clsx'
import ClientInfo, { type ClientInfoProps } from './ClientInfo'

export type PageHeaderProps = {
    title: string
    client: ClientInfoProps
}

export default function PageHeader(props: PageHeaderProps) {
    const { title, client } = props
    const hasClientInfo = client.name || client.link

    return (
        <div className="tw-mb-9 md:tw-mb-16 tw-space-y-1.5">
            <h1
                className={clsx(
                    'tw-font-semibold tw-text-slate-600 dark:tw-text-slate-400',
                    hasClientInfo ? 'tw-uppercase tw-text-xl' : 'tw-text-3xl md:tw-text-4xl'
                )}
            >
                {title}
            </h1>

            {hasClientInfo && <ClientInfo name={client.name} link={client.link} />}
        </div>
    )
}
