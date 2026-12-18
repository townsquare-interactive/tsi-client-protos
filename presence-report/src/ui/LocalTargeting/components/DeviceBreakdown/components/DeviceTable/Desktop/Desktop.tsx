import { createColumnHelper } from '@tanstack/react-table'
import { type DeviceTypes } from '../types'
import { Table } from '../../../../Table/Table'
import TableHeader from '../../../../Table/TableHeader/TableHeader'
import TableCell from '../../../../Table/TableCell/TableCell'

import normalizeNumber from '@/helpers/normalizers/normalizeNumber/normalizeNumber'
import normalizePercentDecimal from '@/ui/LocalTargeting/helpers/normalizePercentDecimal'
import TableCellColor from '@/ui/LocalTargeting/components/Table/TableCell/TableCellColor'

export type DeviceTableProps = {
    data: DeviceTypes[]
    className?: string
    setActiveTooltipIndex: (index: number) => void
}

const columnHelper = createColumnHelper<DeviceTypes>()

const columns = [
    columnHelper.accessor((row) => row.deviceType, {
        id: 'deviceType',
        header: () => <TableHeader header="Device Type" className="tw-text-left !tw-text-2xs md:!tw-text-sm tw-pl-4 md:tw-pl-12" />,
        cell: (props) => {
            const displayName = props.getValue()
            return (
                <TableCellColor
                    cellValue={displayName}
                    className="!tw-p-0 tw-text-left tw-font-semibold dark:tw-text-slate-200"
                    color={props.row.original.color}
                />
            )
        },
    }),
    columnHelper.accessor((row) => row.impressions, {
        id: 'impressions',
        header: () => <TableHeader header="Impressions" className="!tw-text-2xs md:!tw-text-sm" />,
        cell: (props) => <TableCell cellValue={`${normalizeNumber(props.getValue())}`}></TableCell>,
    }),
    columnHelper.accessor((row) => row.clicks, {
        id: 'clicks',
        header: () => <TableHeader header="Clicks" className="!tw-text-2xs md:!tw-text-sm" />,
        cell: (props) => <TableCell cellValue={props.getValue()}></TableCell>,
    }),
    columnHelper.accessor((row) => row.ctr, {
        id: 'ctr',
        header: () => <TableHeader header="CTR" className="!tw-text-2xs md:!tw-text-sm" />,
        cell: (props) => <TableCell cellValue={`${normalizePercentDecimal(props.getValue())}`}></TableCell>,
    }),

    // TODO: Uncomment this when backend will return data
    // columnHelper.accessor((row) => row.change, {
    //     id: 'change',
    //     header: () => <TableHeader header="Change" className="!tw-text-2xs md:!tw-text-sm" />,
    //     cell: (props) => (
    //         <TableCell cellValue="">
    //             <ChangeIcon type={props.getValue()} className="!tw-text-3xs md:!tw-text-xs" />
    //         </TableCell>
    //     ),
    // }),
]

export default function DeviceTable(props: DeviceTableProps) {
    const { data, setActiveTooltipIndex } = props

    return <Table data={data} columns={columns} activeTooltip setActiveTooltipIndex={setActiveTooltipIndex}></Table>
}
