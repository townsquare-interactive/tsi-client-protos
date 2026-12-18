import { createSearchParams } from '@nanostores/router'

export const $searchParams = createSearchParams()

export const changeSearchParamsAction = (params: Record<string, string | number> = {}) => {
    $searchParams.open({
        ...$searchParams.get(),
        ...params,
    })
}
