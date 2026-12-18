import Content from './Content'
import SelectDateRange from '@/components/SelectDateRange'
import GlobalLoadingIndicatorProvider from '@/providers/GlobalLoadingIndicatorProvider'
import { withRootProvider } from '@/providers/RootProvider'

function Page() {
    return (
        <>
            <SelectDateRange className="tw-mb-16" />
            <GlobalLoadingIndicatorProvider>
                <Content className="tw-space-y-16" />
            </GlobalLoadingIndicatorProvider>
        </>
    )
}

export default withRootProvider(Page)
