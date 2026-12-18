import { withRootProvider } from '@/providers/RootProvider'
import { useFeatures } from '@/stores/features'

function Page() {
    const featureFlags = useFeatures()

    return (
        <div className="tw-bg-slate-100 tw-rounded-md tw-p-4">
            <h1 className="tw-text-2xl tw-font-bold tw-mb-6">Feature Flags</h1>
            <pre>{JSON.stringify(featureFlags, null, 2)}</pre>
        </div>
    )
}

export default withRootProvider(Page)
