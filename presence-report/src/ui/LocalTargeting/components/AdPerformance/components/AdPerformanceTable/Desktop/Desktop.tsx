import { Table } from '../../../../Table/Table'
import { createColumnHelper } from '@tanstack/react-table'
import TableCell from '../../../../Table/TableCell/TableCell'
import TableHeader from '../../../../Table/TableHeader/TableHeader'
import normalizeNumber from '@/helpers/normalizers/normalizeNumber/normalizeNumber'
import normalizePercentDecimal from '@/ui/LocalTargeting/helpers/normalizePercentDecimal'
import { capitalize } from '@/ui/LocalTargeting/components/AdPerformance/helpers/capitalize.ts'
import ChangeIcon from '@/ui/LocalTargeting/components/DeviceBreakdown/components/DeviceTable/Icons/ChangeIcon.tsx'
import type { AdPerformance } from '@/ui/LocalTargeting/components/AdPerformance/components/AdPerformanceTable/types'

type DesktopProps = {
    data: AdPerformance[]
    setActiveTooltipIndex: (index: number) => void
}

const columnHelper = createColumnHelper<AdPerformance>()
const columns = [
    columnHelper.accessor((row) => row.adType, {
        id: 'id',
        header: () => <TableHeader header="" className="tw-text-left !tw-text-2xs md:!tw-text-sm" />,
        cell: () => <TableCell cellValue="" className="!tw-text-xs md:!tw-text-sm !tw-p-0"></TableCell>,
    }),
    columnHelper.accessor((row) => row.adType, {
        id: 'adType',
        header: () => <TableHeader header="Ad Image" className="tw-text-left !tw-text-2xs md:!tw-text-sm tw-pl-2" />,
        cell: (props) => {
            return <TableCell cellValue={capitalize(props.getValue())} className="!tw-p-0 tw-text-left tw-font-semibold dark:tw-text-slate-200" />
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
    columnHelper.accessor((row) => row.change, {
        id: 'change',
        header: () => <TableHeader header="Change" className="!tw-text-2xs md:!tw-text-sm" />,
        cell: (props) => (
            <TableCell cellValue="">
                <ChangeIcon type={props.getValue()} className="!tw-text-3xs md:!tw-text-xs" />
            </TableCell>
        ),
    }),
]

export default function Desktop(props: DesktopProps) {
    const { data, setActiveTooltipIndex } = props

    return <Table data={data} columns={columns} activeTooltip setActiveTooltipIndex={setActiveTooltipIndex}></Table>
}
