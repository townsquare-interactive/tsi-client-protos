import FullWidthContainer from '@/components/FullWidthContainer'
import TopBarButton from './TopBarButton'
import PageHeader from '@/components/PageHeader'
import type { ClientInfoProps } from '../PageHeader/ClientInfo'

type TopBarProps = {
    title: string
    contactCardUrl: string | null
    client: ClientInfoProps
}

export default function TopBar(props: TopBarProps) {
    const { title, client, contactCardUrl } = props

    return (
        <>
            {contactCardUrl && (
                <FullWidthContainer className="tw-flex tw-justify-center md:tw-justify-end tw-px-6 tw-py-3 tw-gap-4">
                    <TopBarButton href={contactCardUrl} icon={<i className="fa-solid fa-comment tw-text-white tw-w-2.5 tw-h-3.5 dark:tw-text-slate-900"></i>}>
                        Contact TSI Support
                    </TopBarButton>
                </FullWidthContainer>
            )}

            <div className="tw-mb-9 md:tw-mb-16 tw-mt-9">
                <PageHeader title={title} client={client} />
            </div>
        </>
    )
}
