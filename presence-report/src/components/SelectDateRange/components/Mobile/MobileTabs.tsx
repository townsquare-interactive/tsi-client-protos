import { Tab } from '@headlessui/react'
import clsx from 'clsx'

type TabEntity = {
    label: string
    id: string
    content: React.ReactNode
}

interface MobileTabsProps {
    entities: TabEntity[]
}

export default function MobileTabs(props: MobileTabsProps) {
    const { entities } = props

    return (
        <Tab.Group<'div'>>
            <div className="tw-flex tw-justify-center tw-mt-9 tw-mb-3">
                <Tab.List className="tw-bg-slate-200 dark:tw-bg-slate-800 tw-border-2 tw-border-slate-200 dark:tw-border-slate-800 tw-rounded-full tw-text-xs tw-text-slate-600 dark:tw-text-white">
                    {entities.map((entity) => (
                        <Tab
                            key={`tab-${entity.id}`}
                            className={({ selected }) =>
                                clsx('tw-px-3 tw-py-1', {
                                    'tw-bg-white dark:tw-bg-slate-900 tw-rounded-full': selected,
                                })
                            }
                        >
                            {entity.label}
                        </Tab>
                    ))}
                </Tab.List>
            </div>

            <Tab.Panels className="tw-flex tw-w-full tw-overflow-y-scroll">
                {entities.map((entity) => (
                    <Tab.Panel key={`content-${entity.id}`} className="tw-flex-1 tw-overflow-y-auto tw-px-6 tw-py-3">
                        {entity.content as React.JSX.Element}
                    </Tab.Panel>
                ))}
            </Tab.Panels>
        </Tab.Group>
    )
}
