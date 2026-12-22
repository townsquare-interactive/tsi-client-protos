// Prototype: "In Place for You Today" for v2. Everything set up for the client so far, as a number and a label each.
import Card from '@/components/Card'
import StickyHeader from './StickyHeader'

/** "24 online directory listings" -> { value: "24", label: "Online directory listings" } */
const parseItem = (item: string) => {
    const [, value = '', label] = item.match(/^([\d,]+)\s+(.+)$/) ?? [undefined, '', item]

    return { value, label: label.charAt(0).toUpperCase() + label.slice(1) }
}

export default function InPlace({ items }: { items: string[] }) {
    if (!items.length) {
        return null
    }

    return (
        <section>
            <StickyHeader
                sticky={false}
                title="In Place for You Today"
                tooltip={{
                    title: 'In Place for You Today',
                    content: [{ text: 'The work we’ve done for you so far that helps people and AI find your business.' }],
                }}
            />
            <Card.Container data-in-place className="tw-p-6 sm:tw-p-8">
                <ul className="tw-grid tw-grid-cols-2 lg:tw-grid-cols-4 tw-gap-x-6 tw-gap-y-8">
                    {items.map(parseItem).map(({ value, label }) => (
                        <li key={label}>
                            {value && <p className="tw-text-4xl tw-font-bold tw-text-cyan-500 dark:tw-text-cyan-400">{value}</p>}
                            <p className="tw-mt-1 tw-text-sm tw-text-slate-600 dark:tw-text-slate-300">{label}</p>
                        </li>
                    ))}
                </ul>
            </Card.Container>
        </section>
    )
}
