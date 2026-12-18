const domainByEnv: Record<string, string> = {
    s7: 'https://staging7.townsquareinteractive.com',
    s5: 'https://staging005.townsquareinteractive.com',
    prod: 'https://production.townsquareinteractive.com',
}

const getApiUrl = (env?: string) => {
    // Prototype: env=mock reads src/mock/data.ts instead of a real backend
    if (!env || env === 'mock') {
        return 'mock:'
    }

    if (!domainByEnv[env]) {
        throw new Error(`Unable to get api url for the "${env}"`)
    }

    return `${domainByEnv[env]}/laravel/api/v2/public`
}

export default getApiUrl
