import clsx from 'clsx'

export type WebsiteLinkProps = {
    url: URL
    className?: string
}

const formatText = (text: string) => {
    return text.replace(/^www./, '')
}

export default function WebsiteLink(props: WebsiteLinkProps) {
    const { url, className } = props

    return (
        <a href={url.href} className={clsx('tw-text-lg tw-font-normal tw-text-slate-800 dark:tw-text-slate-200', className)} target="_blank" rel="noreferrer">
            {formatText(url.hostname)}
        </a>
    )
}
