import { render, queries, within, type RenderOptions } from '@testing-library/react'
// import * as customQueries from './custom-queries'
import { type ReactElement } from 'react'

const allQueries = {
    ...queries,
    //...customQueries,
}

const customScreen = within(document.body, allQueries)

const customRender = (ui: ReactElement, options?: Omit<RenderOptions, 'queries'>) => {
    return render(ui, { queries: allQueries, ...options })
}

export * from '@testing-library/react'

export { customScreen as screen, customRender as render }
