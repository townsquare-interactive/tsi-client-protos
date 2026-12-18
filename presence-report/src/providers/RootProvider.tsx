import { $features, type Features } from '@/stores/features'
import QueryProvider from './QueryProvider'
import type { ComponentType, PropsWithChildren } from 'react'
import { $serviceKeys, type ServiceKeys } from '@/stores/serviceKeys'
import { $globalConfig, type GlobalConfig } from '@/stores/globalConfig'
import { PathnameProvider } from './PathnameProvider'
import { $client, type Client } from '@/stores/client'

export type RootProviderProps = PropsWithChildren & {
    features: Features | null
    serviceKeys: ServiceKeys | null
    pathname: string
    config: GlobalConfig
    client: Client | null
}

function RootProvider(props: RootProviderProps) {
    if (props.features) {
        $features.set({
            ...$features.get(),
            ...props.features,
        })
    }

    if (props.serviceKeys) {
        $serviceKeys.set(props.serviceKeys)
    }

    if (props.config) {
        $globalConfig.set(props.config)
    }

    if (props.client) {
        $client.set(props.client)
    }

    return (
        <PathnameProvider value={props.pathname}>
            <QueryProvider>{props.children}</QueryProvider>
        </PathnameProvider>
    )
}

export function withRootProvider<T extends object = object>(WrappedComponent: ComponentType<T>) {
    const displayName = WrappedComponent.displayName || WrappedComponent.name || 'Component'

    const Component = (props: T & RootProviderProps) => {
        const { features, serviceKeys, pathname, config, client, ...rest } = props

        return (
            <RootProvider features={features} serviceKeys={serviceKeys} pathname={pathname} config={config} client={client}>
                <WrappedComponent {...(rest as T)} />
            </RootProvider>
        )
    }

    Component.displayName = `withAppProvider(${displayName})`

    return Component
}
