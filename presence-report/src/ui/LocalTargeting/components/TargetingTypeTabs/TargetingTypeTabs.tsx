import TabItem from './components/TabItem/TabItem'
import { useTargeting, type SelectedTargetingTab } from '../../contexts/TargetingTypeContext'

type TargetingTypeTabsProps = {
    tabs: {
        type: SelectedTargetingTab
        label: string
    }[]
}

export default function TargetingTypeTabs(props: TargetingTypeTabsProps) {
    const { tabs } = props
    const { targetingType, setTargetingType } = useTargeting()

    if (tabs.length < 2) {
        return null
    }

    return (
        <div className="tw-flex tw-flex-row tw-justify-center">
            <ul className="tw-flex tw-flex-row tw-max-w-[450px] tw-w-full tw-bg-white dark:tw-bg-slate-950 tw-rounded-full tw-p-1">
                {tabs.map((tab) => {
                    return <TabItem key={tab.type} label={tab.label} onClick={() => setTargetingType(tab.type)} isSelected={targetingType === tab.type} />
                })}
            </ul>
        </div>
    )
}
