import { flexRender, getCoreRowModel, useReactTable } from '@tanstack/react-table'
import type { TableProps } from './types'

export function Table<D extends Record<string, any>>({ data, columns, setActiveTooltipIndex }: TableProps<D>) {
    const { getHeaderGroups, getRowModel } = useReactTable({
        data,
        columns,
        getCoreRowModel: getCoreRowModel(),
    })

    return (
        <div className="tw-w-full tw-flex tw-flex-col tw-max-h-[600px] tw-overflow-y-auto">
            <table className="">
                <thead className="tw-bg-base-100 dark:tw-bg-base-800 tw-p-4 tw-sticky tw-top-0">
                    {getHeaderGroups().map((headerGroup) => (
                        <tr className="tw-border-b tw-border-slate-200 dark:tw-border-slate-950" key={headerGroup.id}>
                            {headerGroup.headers.map((header) => {
                                return (
                                    <th className="tw-py-3" key={header.id}>
                                        {flexRender(header.column.columnDef.header, header.getContext())}
                                    </th>
                                )
                            })}
                        </tr>
                    ))}
                </thead>
                <tbody className="tw-text-center dark:tw-bg-base-900">
                    {getRowModel().rows.map((row, index) => (
                        <tr
                            className="tw-border-b tw-border-slate-50 hover:tw-bg-primary-100/50 dark:tw-border-slate-950 hover:dark:tw-bg-slate-950 focus:tw-bg-primary-100/50 tw-cursor-pointer last:tw-border-b-0"
                            key={row.id}
                            onMouseEnter={() => setActiveTooltipIndex(index)}
                            onMouseLeave={() => setActiveTooltipIndex(-1)}
                        >
                            {row.getVisibleCells().map((cell) => {
                                return (
                                    <td className="tw-p-2" key={cell.id}>
                                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                    </td>
                                )
                            })}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}
