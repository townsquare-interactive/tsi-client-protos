import { createColumnHelper } from '@tanstack/react-table'
import { type PerformanceTable } from '../types'
import { type ApiResponsePerformanceChart } from '@/types/api'
import { Table } from '../../../../Table/Table'
import TableHeader from '../../../../Table/TableHeader/TableHeader'
import TableCell from '../../../../Table/TableCell/TableCell'

import normalizePercentDecimal from '@/ui/LocalTargeting/helpers/normalizePercentDecimal'
import normalizeNumber from '@/helpers/normalizers/normalizeNumber/normalizeNumber'

export type PerformanceTableProps = {
    data: ApiResponsePerformanceChart['targetingType']['geotargeting'] | ApiResponsePerformanceChart['targetingType']['retargeting']
    className?: string
    setActiveTooltipIndex: (index: number) => void
}

const columnHelper = createColumnHelper<PerformanceTable>()

const columns = [
    columnHelper.accessor((row) => row.month, {
        id: 'month',
        header: () => <TableHeader header="Date" className="tw-pl-7 tw-text-left" />,
        cell: (props) => <TableCell cellValue={props.getValue()} className="tw-text-left tw-font-semibold tw-pl-5 dark:tw-text-slate-200"></TableCell>,
    }),
    columnHelper.accessor((row) => row.impressions, {
        id: 'impressions',
        header: () => <TableHeader hasIcon iconColor="cyan" header="Impressions" />,
        cell: (props) => <TableCell cellValue={`${normalizeNumber(props.getValue())}`}></TableCell>,
    }),
    columnHelper.accessor((row) => row.clicks, {
        id: 'clicks',
        header: () => <TableHeader hasIcon iconColor="slate" header="Clicks" />,
        cell: (props) => <TableCell cellValue={props.getValue()}></TableCell>,
    }),
    columnHelper.accessor((row) => row.ctr, {
        id: 'ctr',
        header: () => <TableHeader hasIcon iconColor="orange" header="CTR" />,
        cell: (props) => <TableCell cellValue={`${normalizePercentDecimal(props.getValue())}`}></TableCell>,
    }),
]

export default function PerformanceTable(props: PerformanceTableProps) {
    const { data, setActiveTooltipIndex } = props

    return <Table data={data} columns={columns} activeTooltip setActiveTooltipIndex={setActiveTooltipIndex}></Table>
}
