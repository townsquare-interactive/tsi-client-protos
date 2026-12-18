import Content from './Content'
import { withRootProvider } from '@/providers/RootProvider'
import GlobalLoadingIndicatorProvider from '@/providers/GlobalLoadingIndicatorProvider'

function Page() {
    return (
        <GlobalLoadingIndicatorProvider>
            <Content />
        </GlobalLoadingIndicatorProvider>
    )
}

export default withRootProvider(Page)
