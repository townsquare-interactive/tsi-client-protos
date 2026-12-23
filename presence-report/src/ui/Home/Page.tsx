import Content from './Content'
import SelectDateRange from '@/components/SelectDateRange'
import StickyBar from '@/components/StickyBar'
import GlobalLoadingIndicatorProvider from '@/providers/GlobalLoadingIndicatorProvider'
import { withRootProvider } from '@/providers/RootProvider'

function Page() {
    return (
        <>
            {/* Prototype: the date bar sticks like the AI Report's headers. The padding clears the logo that hangs from the nav,
                and the smaller margins make up for it, so nothing else moves */}
            <StickyBar className="-tw-mt-2.5 tw-mb-[54px] tw-py-2.5">{(isStuck) => <SelectDateRange onDark={isStuck} />}</StickyBar>
            <GlobalLoadingIndicatorProvider>
                <Content className="tw-space-y-16" />
            </GlobalLoadingIndicatorProvider>
        </>
    )
}

export default withRootProvider(Page)
