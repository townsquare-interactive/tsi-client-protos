// Prototype: editable color table. Edits stay in this browser and do not change the report itself
import { useEffect, useState } from 'react'
import clsx from 'clsx'
import Button from '@/components/Button'
import { oklchToHex, parseColor } from './oklch'

/** Hex values. `dark` is null when dark mode uses the same color */
type Color = { id: string; light: string; dark: string | null }
export type ColorGroup = { name: string; description: string; colors: Color[] }

type Edit = { light?: string; dark?: string; note?: string }
type Edits = Record<string, Edit>

const STORAGE_KEY = 'presence-report-color-edits'

const inputClassName =
    'tw-w-full tw-rounded tw-border tw-border-slate-300 dark:tw-border-slate-600 tw-bg-white dark:tw-bg-slate-950 tw-px-2 tw-py-1 tw-text-sm tw-text-slate-900 dark:tw-text-white'

/** Edits saved before the table used OKLCH are hex, so they're converted here */
function loadEdits(): Edits {
    try {
        const saved: Edits = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}')
        return Object.fromEntries(
            Object.entries(saved).map(([id, { light, dark, note }]) => [
                id,
                {
                    ...(light && { light: parseColor(light) ?? undefined }),
                    ...(dark && { dark: parseColor(dark) ?? undefined }),
                    ...(note && { note }),
                },
            ])
        )
    } catch {
        return {}
    }
}

const toOklch = (hex: string) => parseColor(hex) ?? hex
const describe = (value: string) => `${value} ${oklchToHex(value).hex}`

export default function ColorTable({ groups }: { groups: ColorGroup[] }) {
    const [edits, setEdits] = useState<Edits>(loadEdits)
    const [copyLabel, setCopyLabel] = useState('Copy changes')

    useEffect(() => localStorage.setItem(STORAGE_KEY, JSON.stringify(edits)), [edits])

    const update = (id: string, field: keyof Edit, value: string, original: string) => {
        setEdits((current) => {
            const { [id]: edit = {}, ...others } = current
            const { [field]: _previous, ...rest } = edit
            const next: Edit = value === original ? rest : { ...rest, [field]: value }
            return Object.keys(next).length ? { ...others, [id]: next } : others
        })
    }

    const changes = groups.flatMap(({ colors }) =>
        colors.flatMap(({ id, light, dark }) => {
            const edit = edits[id]
            if (!edit) return []
            return [
                edit.light && `${id}: ${describe(toOklch(light))} → ${describe(edit.light)}`,
                edit.dark && `${id} (dark mode): ${dark ? describe(toOklch(dark)) : 'same as light'} → ${describe(edit.dark)}`,
                edit.note && `${id} note: ${edit.note}`,
            ].filter(Boolean)
        })
    )

    const copyChanges = async () => {
        try {
            await navigator.clipboard.writeText(changes.join('\n'))
            setCopyLabel('Copied')
        } catch {
            setCopyLabel('Copy failed')
        }
        setTimeout(() => setCopyLabel('Copy changes'), 1500)
    }

    const reset = () => {
        if (window.confirm('Discard all your color edits and notes?')) setEdits({})
    }

    return (
        <div className="tw-rounded-lg tw-bg-white dark:tw-bg-slate-900 tw-p-6 tw-text-slate-900 dark:tw-text-white">
            <div className="tw-flex tw-flex-wrap tw-items-center tw-justify-between tw-gap-4">
                <div>
                    <h1 className="tw-text-2xl tw-font-semibold">Colors</h1>
                    <p className="tw-text-sm tw-text-slate-600 dark:tw-text-slate-300">
                        Edits are saved in this browser only. They don’t change the report. You can type OKLCH or hex.
                    </p>
                </div>
                <div className="tw-flex tw-items-center tw-gap-2">
                    <Button size="sm" variant="secondary" type="ghost" disabled={!changes.length} onClick={reset}>
                        Reset
                    </Button>
                    <Button size="sm" disabled={!changes.length} onClick={copyChanges}>
                        {copyLabel}
                    </Button>
                </div>
            </div>

            <div className="tw-overflow-x-auto">
                <table className="tw-mt-4 tw-w-full tw-min-w-[960px] tw-table-fixed tw-text-left tw-text-sm">
                    <thead>
                        <tr className="tw-border-b tw-border-slate-300 dark:tw-border-slate-600">
                            <th className="tw-w-32 tw-py-2 tw-font-semibold">Name</th>
                            <th className="tw-w-[19rem] tw-py-2 tw-font-semibold">Light mode</th>
                            <th className="tw-w-[19rem] tw-py-2 tw-font-semibold">Dark mode</th>
                            <th className="tw-py-2 tw-font-semibold">Notes</th>
                        </tr>
                    </thead>
                    {groups.map((group) => (
                        <tbody key={group.name}>
                            <tr>
                                <th colSpan={4} scope="rowgroup" className="tw-pb-2 tw-pt-6 tw-font-normal">
                                    <span className="tw-text-base tw-font-semibold tw-capitalize">{group.name}</span>
                                    <span className="tw-ml-3 tw-text-slate-600 dark:tw-text-slate-300">
                                        {group.description}
                                    </span>
                                </th>
                            </tr>
                            {group.colors.map(({ id, light, dark }) => {
                                const edit = edits[id] ?? {}
                                const lightValue = edit.light ?? toOklch(light)
                                // Without a dark color of its own, dark mode follows the light one, edits included
                                const darkOriginal = dark ? toOklch(dark) : lightValue

                                return (
                                    <tr key={id} className="tw-border-t tw-border-slate-200 dark:tw-border-slate-700">
                                        <th scope="row" className="tw-py-2 tw-font-medium">
                                            {id}
                                        </th>
                                        <td className="tw-py-2 tw-pr-6">
                                            <ColorCell
                                                label={id}
                                                value={lightValue}
                                                original={toOklch(light)}
                                                onChange={(value) => update(id, 'light', value, toOklch(light))}
                                            />
                                        </td>
                                        <td className="tw-py-2 tw-pr-6">
                                            <ColorCell
                                                label={`${id} dark mode`}
                                                value={edit.dark ?? darkOriginal}
                                                original={darkOriginal}
                                                followsLight={!dark}
                                                onChange={(value) => update(id, 'dark', value, darkOriginal)}
                                            />
                                        </td>
                                        <td className="tw-py-2">
                                            <input
                                                className={inputClassName}
                                                aria-label={`${id} notes`}
                                                value={edit.note ?? ''}
                                                onChange={(event) => update(id, 'note', event.target.value, '')}
                                            />
                                        </td>
                                    </tr>
                                )
                            })}
                        </tbody>
                    ))}
                </table>
            </div>
        </div>
    )
}

type ColorCellProps = {
    label: string
    value: string
    original: string
    /** Dark mode has no color of its own here, so `original` is the light color */
    followsLight?: boolean
    onChange: (value: string) => void
}

function ColorCell({ label, value, original, followsLight = false, onChange }: ColorCellProps) {
    const [draft, setDraft] = useState(value)
    const { hex, isExact } = oklchToHex(value)
    const isChanged = value !== original

    useEffect(() => setDraft(value), [value])

    // Anything that isn't a color goes back to the last good value
    const commit = () => {
        const color = parseColor(draft)
        setDraft(color ?? value)
        if (color && color !== value) onChange(color)
    }

    return (
        <div>
            <div className="tw-flex tw-items-center tw-gap-2">
                <input
                    type="color"
                    aria-label={`Pick ${label}`}
                    className="tw-h-8 tw-w-10 tw-shrink-0 tw-cursor-pointer tw-bg-transparent"
                    value={hex.toLowerCase()}
                    onChange={(event) => onChange(toOklch(event.target.value))}
                />
                <input
                    className={clsx(inputClassName, 'tw-tabular-nums', followsLight && !isChanged && 'tw-border-dashed')}
                    aria-label={`${label} color`}
                    spellCheck={false}
                    value={draft}
                    onChange={(event) => setDraft(event.target.value)}
                    onBlur={commit}
                    onKeyDown={(event) => event.key === 'Enter' && commit()}
                />
            </div>
            <div className="tw-ml-12 tw-mt-1 tw-flex tw-gap-3 tw-text-xs tw-text-slate-600 dark:tw-text-slate-300">
                <span title={isExact ? undefined : 'Too vivid for hex, so this is the closest match'}>
                    {!isExact && '≈ '}
                    {hex}
                </span>
                {followsLight && !isChanged && (
                    <span>
                        <i aria-hidden className="fa-solid fa-link tw-mr-1"></i>
                        Same as light
                    </span>
                )}
                {isChanged && (
                    <button
                        type="button"
                        className="tw-text-cyan-700 dark:tw-text-cyan-300 hover:tw-underline"
                        onClick={() => onChange(original)}
                    >
                        {followsLight ? 'Use same as light' : `Was ${oklchToHex(original).hex}. Undo`}
                    </button>
                )}
            </div>
        </div>
    )
}
