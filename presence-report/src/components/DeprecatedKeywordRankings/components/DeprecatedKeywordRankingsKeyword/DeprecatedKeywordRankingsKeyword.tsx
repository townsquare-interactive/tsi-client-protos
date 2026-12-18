export type DeprecatedKeywordRankingsKeywordProps = {
    title: string
}

export default function DeprecatedKeywordRankingsKeyword(props: DeprecatedKeywordRankingsKeywordProps) {
    const { title } = props

    return <p className="tw-text-cyan-600 dark:tw-text-cyan-400 tw-font-semibold tw-text-base lg:tw-text-lg tw-leading-none tw-text-left">{title}</p>
}
