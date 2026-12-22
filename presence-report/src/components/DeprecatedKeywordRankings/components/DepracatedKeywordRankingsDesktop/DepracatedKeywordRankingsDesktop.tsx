import {
    type ColumnDef,
    useReactTable,
    getCoreRowModel,
    flexRender,
    type SortingState,
    getSortedRowModel,
    getFilteredRowModel,
    type ColumnFiltersState,
} from '@tanstack/react-table'
import clsx from 'clsx'
import { useMemo, useState, type ReactNode } from 'react'
import DeprecatedKeywordRankingsSortIcon from './DeprecatedKeywordRankingsSortIcon'
import type { DeprecatedKeywordRanking } from '../../types'
import DeprecatedKeywordRankingsDesktopItem from './DeprecatedKeywordRankingsDesktopItem'
import DeprecatedKeywordRankingsKeyword from '../DeprecatedKeywordRankingsKeyword'
import DeprecatedKeywordRankingsNoResults from '../DeprecatedKeywordRankingsNoResults'

type DepracatedKeywordRankingsDesktopProps = {
    searchQuery: string
    data: DeprecatedKeywordRanking[]
}

export default function DepracatedKeywordRankingsDesktop(props: DepracatedKeywordRankingsDesktopProps) {
    const { searchQuery, data } = props

    const [sorting, setSorting] = useState<SortingState>([{ id: 'keyword', desc: false }])
    const [activeColID, setActiveColID] = useState<string | null>(null)

    const columnFilters = useMemo(() => {
        return [{ id: 'keyword', value: searchQuery }] as ColumnFiltersState
    }, [searchQuery])

    const table = useReactTable({
        columns,
        data,
        state: {
            sorting,
            columnFilters,
        },
        enableSortingRemoval: false,
        onSortingChange: setSorting,
        getCoreRowModel: getCoreRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        getSortedRowModel: getSortedRowModel(),
    })

    const headerGroups = table.getHeaderGroups()
    const rows = table.getRowModel().rows

    const setActiveColIDCallback = (id: string) => () => {
        setActiveColID(id)
    }

    const clearActiveColID = () => {
        setActiveColID(null)
    }

    if (rows.length === 0) {
        return <DeprecatedKeywordRankingsNoResults />
    }

    /**
     * CAUTION
     *
     * We need to use `border-collapse: separate` and `border-spacing: 0` here,
     * since `thead` uses `position: sticky` and `td` border will overlap `thead` border
     * See this problem: https://stackoverflow.com/questions/50361698/border-style-do-not-work-with-sticky-position-element
     */
    return (
        <table className="tw-block tw-overflow-y-auto tw-max-h-[600px] tw-border-separate tw-border-spacing-0 tw-text-xs lg:tw-text-sm tw-font-semibold tw-w-full tw-text-slate-600 dark:tw-text-slate-300">
            <thead className="tw-sticky tw-top-0 tw-bg-slate-100 dark:tw-bg-[#172033]">
                {headerGroups.map((headerGroup) => (
                    <tr key={headerGroup.id}>
                        {headerGroup.headers.map((header, index) => (
                            <th
                                key={header.id}
                                className={clsx(
                                    'tw-border-r tw-border-b tw-border-t-0 tw-border-slate-200 dark:tw-border-slate-800 tw-font-bold tw-text-xs [text-wrap:nowrap]',
                                    {
                                        // See CAUTION why we add border in this way
                                        'tw-text-left tw-border-l': index === 0,
                                        'tw-cursor-pointer': header.column.getCanSort(),
                                        'tw-bg-slate-200 dark:tw-bg-slate-800': header.id === activeColID,
                                    }
                                )}
                                onClick={header.column.getToggleSortingHandler()}
                                onMouseEnter={setActiveColIDCallback(header.id)}
                                onMouseLeave={clearActiveColID}
                            >
                                {header.isPlaceholder ? null : (
                                    <div
                                        className="tw-px-3 xl:tw-px-4 tw-py-3 tw-flex tw-gap-3 tw-items-center tw-justify-between"
                                        style={{ width: fixedColumnsWidth.includes(header.id) ? FIXED_COLUMN_WIDTH : undefined }}
                                    >
                                        {flexRender(header.column.columnDef.header, header.getContext()) as ReactNode}
                                        {header.column.getCanSort() && <DeprecatedKeywordRankingsSortIcon value={header.column.getIsSorted()} />}
                                    </div>
                                )}
                            </th>
                        ))}
                    </tr>
                ))}
            </thead>

            <tbody>
                {rows.map((row, rowIndex) => (
                    <tr key={row.id} className="tw-group hover:tw-bg-cyan-50">
                        {row.getVisibleCells().map((cell, cellIndex) => {
                            const isDarken = darkenBgColumns.includes(cell.column.id)
                            const isActive = cell.column.id === activeColID

                            let bgClassName

                            if (isActive) {
                                bgClassName = 'tw-bg-slate-100 dark:tw-bg-slate-800/50'
                            } else if (isDarken) {
                                bgClassName = 'tw-bg-slate-50 dark:tw-bg-slate-950'
                            }

                            return (
                                <td
                                    key={cell.id}
                                    className={clsx(
                                        'tw-w-full tw-text-center tw-text-wrap-[nowrap] tw-border-r tw-border-t tw-border-slate-50 dark:tw-border-slate-950',
                                        isDarken
                                            ? 'group-hover:tw-bg-cyan-100/70 group-hover:dark:tw-bg-slate-900'
                                            : 'group-hover:tw-bg-cyan-50 group-hover:dark:tw-bg-slate-950',
                                        {
                                            // See CAUTION why we add border in this way
                                            'tw-border-l': cellIndex === 0,
                                            'tw-border-b': rowIndex === rows.length - 1,
                                        },
                                        bgClassName
                                    )}
                                    onMouseEnter={setActiveColIDCallback(cell.column.id)}
                                    onMouseLeave={clearActiveColID}
                                >
                                    <div
                                        className="tw-py-4 tw-px-3 xl:tw-px-4"
                                        style={{ width: fixedColumnsWidth.includes(cell.column.id) ? FIXED_COLUMN_WIDTH : undefined }}
                                    >
                                        {flexRender(cell.column.columnDef.cell, cell.getContext()) as ReactNode}
                                    </div>
                                </td>
                            )
                        })}
                    </tr>
                ))}
            </tbody>
        </table>
    )
}

const FIXED_COLUMN_WIDTH = 190

const darkenBgColumns = ['prevRank', 'currentRank']
const fixedColumnsWidth = ['prevRank', 'currentRank']

const columns: ColumnDef<DeprecatedKeywordRanking>[] = [
    {
        accessorKey: 'keyword',
        header: 'Keyword',
        cell: (props) => {
            return <DeprecatedKeywordRankingsKeyword title={props.getValue() as string} />
        },
    },
    {
        id: 'prevRank',
        header: 'Previous Search Rank',
        accessorFn: (original) => original.prevRank.rank,
        cell: (props) => {
            return <DeprecatedKeywordRankingsDesktopItem data={props.row.original.prevRank} />
        },
    },
    {
        id: 'currentRank',
        header: 'Current Search Rank',
        accessorFn: (original) => original.currentRank.rank,
        cell: (props) => {
            return <DeprecatedKeywordRankingsDesktopItem data={props.row.original.currentRank} />
        },
    },
]
