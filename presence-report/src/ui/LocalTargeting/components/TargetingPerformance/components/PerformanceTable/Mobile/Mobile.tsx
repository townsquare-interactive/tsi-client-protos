import { useState } from 'react'
import { type ApiResponsePerformanceChart } from '@/types/api'

import MobileCard from './MobileCard'
import PerformanceTable from '..'
import Button from '@/components/Button/Button'

export type PerformanceTableMobileProps = {
    data: ApiResponsePerformanceChart['targetingType']['geotargeting'] | ApiResponsePerformanceChart['targetingType']['retargeting']
    className?: string
    setActiveTooltipIndex: (index: number) => void
}

export default function PerformanceTableMobile(props: PerformanceTableMobileProps) {
    const { data, setActiveTooltipIndex } = props
    const [table, setTable] = useState(false)

    return (
        <div>
            {table ? (
                <>
                    <PerformanceTable.Desktop data={data} setActiveTooltipIndex={setActiveTooltipIndex} />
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
