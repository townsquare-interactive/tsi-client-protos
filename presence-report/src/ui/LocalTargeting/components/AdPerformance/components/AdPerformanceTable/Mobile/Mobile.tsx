import { useState } from 'react'
import AdPerformanceTable from '..'
import MobileCard from './MobileCard'
import type { AdPerformance } from '../types'
import Button from '@/components/Button/Button'

type MobileProps = {
    data: AdPerformance[]
    setActiveTooltipIndex: (index: number) => void
}

export default function Mobile(props: MobileProps) {
    const { data, setActiveTooltipIndex } = props
    const [table, setTable] = useState(false)

    return (
        <div>
            {table ? (
                <>
                    <AdPerformanceTable.Desktop data={data} setActiveTooltipIndex={setActiveTooltipIndex} />
                    <div className="tw-text-center tw-py-1">
                        <Button variant="primary" type="ghost" size="sm" onClick={() => setTable(false)}>
                            View as Cards
                        </Button>
                    </div>
                </>
            ) : (
                <MobileCard data={data} setActiveTooltipIndex={setActiveTooltipIndex} setTable={setTable} />
            )}
        </div>
    )
}
