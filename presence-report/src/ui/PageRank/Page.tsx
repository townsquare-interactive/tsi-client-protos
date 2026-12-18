import { withRootProvider } from '@/providers/RootProvider'
import Content from './Content'
import GlobalLoadingIndicatorProvider from '@/providers/GlobalLoadingIndicatorProvider'

function Page() {
    return (
        <GlobalLoadingIndicatorProvider>
            <Content />
        </GlobalLoadingIndicatorProvider>
    )
}

export default withRootProvider(Page)
