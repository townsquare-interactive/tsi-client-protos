import type { TooltipEntity, TooltipText } from '@/components/Section/types'

type ContentProps = {
    content: TooltipEntity['content']
}

const formatText = (text: string) => {
    return text.replace(/\*([^\s][^\\*]*)\*/g, '<span>$1</span>')
}

function ContentEntity(props: TooltipText) {
    const { title, text } = props

    return (
        <div className="tw-p-6 tw-text-slate-900 dark:tw-text-white">
            {title && <p className="tw-text-sm tw-font-bold tw-leading-none tw-mb-1.5">{title}</p>}
            <p
                className="tw-text-sm tw-font-normal [&>span]:tw-text-cyan-600 dark:[&>span]:tw-text-cyan-400"
                dangerouslySetInnerHTML={{ __html: formatText(text) }}
            />
        </div>
    )
}

export default function Content(props: ContentProps) {
    const { content } = props

    return (
        <div className="tw-divide-y tw-divide-slate-100 dark:tw-divide-slate-700">
            {content.map((entity, index) => (
                // eslint-disable-next-line react/no-array-index-key
                <ContentEntity key={`content-entity-${index}`} title={entity.title} text={entity.text} />
            ))}
        </div>
    )
}
