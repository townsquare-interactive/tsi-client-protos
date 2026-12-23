// Prototype: the "All types" dropdown in the What TSI Did for You header. It filters the numbers and the activity list together.
import { Listbox } from '@headlessui/react'
import clsx from 'clsx'

export type UpdateType = 'post' | 'page' | 'blog' | 'faq' | 'listing' | 'other'

/** In menu order */
const TYPE_LABEL: Record<UpdateType, string> = {
    post: 'Google posts',
    page: 'Website pages',
    blog: 'Blog posts',
    faq: 'FAQs',
    listing: 'Listings',
    other: 'Other',
}

const KIND_TYPE: Record<string, UpdateType> = {
    gbp_post: 'post',
    local_page: 'page',
    faq: 'faq',
    listing_dedup: 'listing',
}

export const getKindType = (kind: string): UpdateType => KIND_TYPE[kind] ?? 'other'

/** The numbers come as plain text ("9 blog posts published"), so their type is read from the words. The order matters: "directory listings" before "pages" */
const TEXT_TYPE: [RegExp, UpdateType][] = [
    [/listing/i, 'listing'],
    [/blog/i, 'blog'],
    [/faq/i, 'faq'],
    [/google/i, 'post'],
    [/page/i, 'page'],
]

export const getTextType = (text: string): UpdateType => TEXT_TYPE.find(([words]) => words.test(text))?.[1] ?? 'other'

type Props = {
    /** Only the types this report has */
    types: Set<UpdateType>
    /** Null for all */
    selected: UpdateType | null
    onSelect: (type: UpdateType | null) => void
    /** The stuck header is dark in both light and dark mode, so the text turns light */
    onDark: boolean
}

/** Same look as the month dropdown in QuestionsHeader */
export default function UpdateFilter({ types, selected, onSelect, onDark }: Props) {
    const options = [
        { value: null, label: 'All types' },
        ...(Object.keys(TYPE_LABEL) as UpdateType[]).filter((type) => types.has(type)).map((value) => ({ value, label: TYPE_LABEL[value] })),
    ]
    const label = selected ? TYPE_LABEL[selected] : 'All types'

    return (
        <Listbox value={selected} onChange={onSelect} as="div" className="tw-relative tw-ml-auto">
            <Listbox.Button
                aria-label={`Type of update: ${label}`}
                className={clsx(
                    'tw-flex tw-items-center tw-gap-2 tw-whitespace-nowrap tw-rounded-md tw-border tw-border-transparent tw-px-1.5 sm:tw-px-3 tw-py-2 sm:tw-py-1.5 tw-text-sm sm:tw-text-[15px] sm:tw-leading-5 tw-font-semibold',
                    onDark
                        ? 'tw-text-slate-100 hover:tw-bg-slate-500/50'
                        : 'tw-text-slate-600 dark:tw-text-white hover:tw-bg-slate-200 dark:hover:tw-bg-slate-600'
                )}
            >
                {label}
                <span aria-hidden>
                    <i className="fa-solid fa-caret-down"></i>
                </span>
            </Listbox.Button>
            <Listbox.Options className="tw-absolute tw-right-0 tw-top-full tw-z-10 tw-mt-1 tw-w-48 tw-rounded-lg tw-bg-white dark:tw-bg-slate-800 tw-py-1 tw-text-sm tw-shadow-lg tw-ring-1 tw-ring-slate-200 dark:tw-ring-slate-700 focus:tw-outline-none">
                {options.map(({ value, label }) => (
                    <Listbox.Option
                        key={label}
                        value={value}
                        className={({ active, selected }) =>
                            clsx(
                                'tw-cursor-pointer tw-px-4 tw-py-2 tw-text-slate-700 dark:tw-text-slate-200',
                                active && 'tw-bg-cyan-50 dark:tw-bg-slate-700',
                                selected && 'tw-font-semibold'
                            )
                        }
                    >
                        {label}
                    </Listbox.Option>
                ))}
            </Listbox.Options>
        </Listbox>
    )
}
