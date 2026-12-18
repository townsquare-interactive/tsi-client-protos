import { createColumnHelper } from '@tanstack/react-table'
import { type AdLocationsData } from '../types'
import { Table } from '../../../../Table/Table'
import TableHeader from '../../../../Table/TableHeader/TableHeader'
import TableCell from '../../../../Table/TableCell/TableCell'

export type AdTableProps = {
    data: AdLocationsData[]
    className?: string
    setActiveTooltipIndex: (index: number) => void
}

const columnHelper = createColumnHelper<AdLocationsData>()

const columns = [
    columnHelper.accessor((row) => row.city_name, {
        id: 'city_name',
        header: () => <TableHeader header="City Name" className="tw-pl-7 tw-text-left" />,
        cell: (props) => <TableCell cellValue={props.getValue()} className="tw-text-left tw-font-semibold tw-pl-5 dark:tw-text-slate-200"></TableCell>,
    }),
    columnHelper.accessor((row) => row.region_name, {
        id: 'region_name',
        header: () => <TableHeader header="Region Name" />,
        cell: (props) => <TableCell cellValue={props.getValue()} className="dark:tw-text-slate-200"></TableCell>,
    }),
    columnHelper.accessor((row) => row.impressions, {
        id: 'impressions',
        header: () => <TableHeader header="Impressions" />,
        cell: (props) => <TableCell cellValue={props.getValue()}></TableCell>,
    }),
    columnHelper.accessor((row) => row.clicks, {
        id: 'clicks',
        header: () => <TableHeader header="Clicks" />,
        cell: (props) => <TableCell cellValue={props.getValue()}></TableCell>,
    }),
]

export default function AdTable(props: AdTableProps) {
    const { data, setActiveTooltipIndex } = props

    return <Table data={data} columns={columns} activeTooltip setActiveTooltipIndex={setActiveTooltipIndex}></Table>
}
