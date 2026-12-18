import WebsiteLink from './components/WebsiteLink/WebsiteLink'
import parseUrl from './helpers/parseUrl'

export type ClientInfoProps = {
    name: string | null
    link: string | null
}

const TITLE_CLASSNAMES = 'tw-text-slate-800 dark:tw-text-slate-200 tw-text-3xl md:tw-text-4xl tw-font-semibold'

export default function ClientInfo(props: ClientInfoProps) {
    const { name, link } = props
    const url = parseUrl(link)

    // Render name as title and link as subtitle
    if (name) {
        return (
            <div className="tw-flex tw-flex-col md:tw-flex-row md:tw-justify-between md:tw-items-end  tw-space-y-1.5 md:tw-space-y-0">
                <h2 className={TITLE_CLASSNAMES}>{name}</h2>

                {url && <WebsiteLink url={url} />}
            </div>
        )
    }

    // Render link as title
    if (url) {
        return <WebsiteLink url={url} className={TITLE_CLASSNAMES} />
    }

    // Fallback
    return null
}
