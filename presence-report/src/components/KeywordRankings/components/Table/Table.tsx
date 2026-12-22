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
import SortIcon from './components/SortIcon'
import type { KeywordRanking, KeywordRankingMeta } from '@/components/KeywordRankings/types'
import RankColDesktop from './components/RankColDesktop'
import Keyword from '../Keyword'
import NoResults from '../NoResults'
import HeaderLabelByDevice from '../HeaderLabelByDevice'
import { useGreater } from '@/hooks/useBreakpoint'
import KeywordAnalyticsChangeBadge from '../KeywordAnalyticsChangeBadge'
import { useFeatures } from '@/stores/features'
import SearchVolumeValue from './components/SearchVolumeValue/SearchVolumeValue'

type TableProps = {
    searchQuery: string
    data: KeywordRanking[]
}

export default function Table(props: TableProps) {
    const { searchQuery, data } = props
    const features = useFeatures()

    const [sorting, setSorting] = useState<SortingState>([{ id: 'keyword', desc: false }])
    const isDesktop = useGreater('lg')
    const fixedColumnWidth = isDesktop ? 190 : 123

    const columnFilters = useMemo(() => {
        return [{ id: 'keyword', value: searchQuery }] as ColumnFiltersState
    }, [searchQuery])

    const filteredColumns = useMemo(() => {
        if (!features.enableBrightlocalMsvRequestFE) {
            // @ts-expect-error we have the `accessorKey` field
            return columns.filter((column) => column.accessorKey !== 'searchVolume')
        }

        return columns
    }, [features.enableBrightlocalMsvRequestFE])

    const table = useReactTable({
        columns: filteredColumns,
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
        meta: {
            serpScreenshotUrls: data.map((item) => ({
                keyword: item.keyword,
                serpScreenshotUrl: item.serpScreenshotUrl,
            })),
        },
    })

    const headerGroups = table.getHeaderGroups()
    const rows = table.getRowModel().rows

    if (rows.length === 0) {
        return <NoResults />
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
            <thead className="tw-sticky tw-top-0 tw-bg-slate-100 dark:tw-bg-slate-900">
                {headerGroups.map((headerGroup) => (
                    <tr key={headerGroup.id}>
                        {headerGroup.headers.map((header, index) => (
                            <th
                                key={header.id}
                                className={clsx(
                                    'tw-border-b tw-border-t-0 tw-border-slate-200 dark:tw-border-slate-800 tw-font-bold tw-text-2xs lg:tw-text-xs [text-wrap:nowrap]',
                                    {
                                        // See CAUTION why we add border in this way
                                        'tw-text-left': index === 0,
                                        'tw-cursor-pointer': header.column.getCanSort(),
                                    }
                                )}
                                onClick={header.column.getToggleSortingHandler()}
                            >
                                {header.isPlaceholder ? null : (
                                    <div
                                        className="tw-px-3 lg:tw-px-4 tw-py-3 tw-flex tw-gap-3 tw-items-center tw-justify-between"
                                        style={{ width: fixedColumnsWidth.includes(header.id) ? fixedColumnWidth : undefined }}
                                    >
                                        {flexRender(header.column.columnDef.header, header.getContext()) as ReactNode}
                                        {header.column.getCanSort() && <SortIcon value={header.column.getIsSorted()} />}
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
                        {row.getVisibleCells().map((cell) => {
                            const isDarken = darkenBgColumns.includes(cell.column.id)

                            let bgClassName

                            if (isDarken) {
                                bgClassName = 'tw-bg-slate-50 dark:tw-bg-slate-950/50'
                            }

                            return (
                                <td
                                    key={cell.id}
                                    className={clsx(
                                        'tw-w-full tw-text-center tw-text-wrap-[nowrap] tw-border-slate-50 dark:tw-border-slate-950 dark:tw-bg-slate-900',
                                        isDarken
                                            ? 'group-hover:tw-bg-cyan-100/70 group-hover:dark:tw-bg-slate-950'
                                            : 'group-hover:tw-bg-cyan-50 group-hover:dark:tw-bg-[#090f21]',

                                        {
                                            'tw-border-t': rowIndex !== 0,
                                        },
                                        bgClassName
                                    )}
                                >
                                    <div
                                        className="tw-py-2.5 tw-px-3 lg:tw-px-4"
                                        style={{ width: fixedColumnsWidth.includes(cell.column.id) ? fixedColumnWidth : undefined }}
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

const darkenBgColumns = ['change']
const fixedColumnsWidth = ['startingSearchRank', 'currentRank']

const columns: ColumnDef<KeywordRanking>[] = [
    {
        accessorKey: 'keyword',
        header: 'Keyword',
        cell: (props) => {
            const data = props.row.original

            return (
                <div className="tw-flex tw-flex-row tw-items-center tw-gap-x-3">
                    {/* <ViewButton onClick={() => {}} /> */}
                    <Keyword
                        title={data.keyword}
                        months={data.months}
                        serpScreenshotUrls={(props.table.options.meta as KeywordRankingMeta).serpScreenshotUrls}
                    />
                </div>
            )
        },
    },
    {
        accessorKey: 'searchVolume',
        header: () => {
            return <HeaderLabelByDevice desktop="Search Volume" fallback="Search Vol" />
        },
        cell: (props) => {
            return <SearchVolumeValue value={props.row.original.searchVolume} />
        },
    },
    {
        id: 'startingSearchRank',
        header: () => {
            return <HeaderLabelByDevice desktop="Starting Search Rank" fallback="Starting  Rank" />
        },
        accessorFn: (original) => original.startingSearchRank.rank,
        cell: (props) => {
            return <RankColDesktop data={props.row.original.startingSearchRank} />
        },
    },
    {
        id: 'currentRank',
        header: () => {
            return <HeaderLabelByDevice desktop="Current Search Rank" fallback="Current  Rank" />
        },
        accessorFn: (original) => original.currentRank.rank,
        cell: (props) => {
            return <RankColDesktop data={props.row.original.currentRank} />
        },
    },
    {
        accessorKey: 'change',
        header: 'Change',
        accessorFn: (original) => original.change.value,
        cell: (props) => {
            const data = props.row.original.change

            return (
                <div className="tw-flex tw-items-center tw-justify-center">
                    <KeywordAnalyticsChangeBadge type={data.type} value={data.value} />
                </div>
            )
        },
    },
    {
        accessorKey: 'map',
        header: 'Map',
        accessorFn: (original) => original.map ?? '-',
    },
]
