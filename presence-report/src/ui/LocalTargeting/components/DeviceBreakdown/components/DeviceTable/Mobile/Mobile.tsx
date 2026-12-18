import { useState } from 'react'
import { type DeviceTypes } from '../types'

import MobileCard from './MobileCard'
import DeviceTable from '..'
import Button from '@/components/Button/Button'

export type DeviceTableMobileProps = {
    data: DeviceTypes[]
    className?: string
    setActiveTooltipIndex: (index: number) => void
}

export default function DeviceTableMobile(props: DeviceTableMobileProps) {
    const { data, setActiveTooltipIndex } = props
    const [table, setTable] = useState(false)

    return (
        <div>
            {table ? (
                <>
                    <DeviceTable.Desktop data={data} setActiveTooltipIndex={setActiveTooltipIndex} />
                    <div className="tw-text-center tw-py-1">
                        <Button variant="primary" type="ghost" size="sm" onClick={() => setTable(false)}>
                            View as Cards
                        </Button>
                    </div>
                </>
            ) : (
                <MobileCard entities={data} setActiveTooltipIndex={setActiveTooltipIndex} setTable={setTable} />
            )}
        </div>
    )
}
