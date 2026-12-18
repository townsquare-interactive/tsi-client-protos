## 🤔 Point People

If you have any questions, suggestions or found incorrect/wrong info, please contact one of the following people

- [@sarria](https://github.com/sarria) or [Juan Sarria in Slack](https://tsmproducts.slack.com/team/U03F8GXRF)
- [@dimatretyak](https://github.com/dimatretyak) or [Dima Tretyak in Slack](https://tsmproducts.slack.com/team/U068HA4LJ58)

## 🔗 Useful links

- [Astro Documentation](https://docs.astro.build/en/getting-started/)
- [Slack Channel](https://tsmproducts.slack.com/archives/C067SJSDPJR)
- URLs by environment
    - [Production](https://client-reporting-dashboard.vercel.app/)
    - [Staging](https://client-reporting-dashboard-git-develop-townsquare-interactive.vercel.app/)
    - [Development](http://localhost:4321/)

## 🚀 Project Structure

Inside of your Astro project, you'll see the following folders and files:

```text
/
├── public/ – Any static assets, like images
├── src/
│   └── data/
│       └── tooltip.ts – Tooltips data
│   └── components/ – Reusable components
│   └── helpers/ – Reusable helpers
│   └── hooks/ – Reusable hooks
│   └── icons/ – Reusable icons
│   └── svgs/ Reusable SVGs
│   └── layouts/
│       └── BaseLayout.astro – Includes required logic (like fetching meta and client info) for all pages
│   └── providers/
│       │── RootProvider.tsx – Required provider with "init" logic for each client side page
│       └── QueryProvider.tsx – Required a query client provider for `@tanstack/react-query`
│   └── stores/
│       │── features.ts – Functions for conditional display of components based on the status of features
│       │── filters.ts – Filter (like selected period, date range and etc)
│       └── searchParams.ts - Search params from URL
│   └── styles/
│       └── global.css - Styles for `BaseLayout.astro`
│   └── tests/
│       │── custom-queries.ts – Custom queries for React Testing Library
│       │── test-utils.ts – Utils for React Testing Library
│       │── globalSetup.ts – Global setup for Vitest. See more here https://vitest.dev/config/#globalsetup
│       └── setup.ts – See more here https://vitest.dev/config/#setupfiles
│   └── ui/
│       │── BaseLaoyt/ - Files for `BaseLayout.astro` file
│       │── Elements/ - Files for `/elements` page
│       │── Home/ - Files for `/` page
│       │── LocalTargeting/ - Files for `/local-targeting` page
│       └── PageRank/ - Files for `/page-rank` page
│   └── pages/ – Each page is exposed as a route based on its file name
│       │── index.astro – Overview page (https://domain.com/)
│       │── page-rank.astro – Page Rank page (https://domain.com/page-rank)
│       │── local-targeting.astro – Local Targeting page (https://domain.com/local-targeting)
│       └── elements.astro – UI page with different button states (https://domain.com/elements)
└── package.json
└── env.d.ts - Declare Typescript types for env variables
```

## How to launch

1. Install bun 1.4.2 or later, as the [root README](../../README.md#installation) describes
2. Clone monorepo repo using `git@github.com:townsquare-interactive/monorepo.git`
3. Navigate to the project folder using `cd monorepo`
4. Switch to the develop branch using `git checkout develop`
5. Navigate to the `client-reporting-dashboard` app folder using `cd apps/client-reporting-dashboard`
6. Install all dependencies with `bun install`
7. Run the project locally using `bun run dev command` or just `bun run dev`
8. After that, you can open `http://localhost:4321` in your browser, but **you will see errors** because we also have to pass [the required params](#required-params) in the url

> [!NOTE]
> For example, instead of http://localhost:4321, you should use `http://localhost:4321/?token=[TOKEN]&client_id=[CLIENT_ID]&env=s5`

> [!TIP]
> You can ping [Dima Tretyak](https://tsmproducts.slack.com/team/U068HA4LJ58) or [Chris Catino](https://tsmproducts.slack.com/team/U044N0M9STZ) to get the current and actual `token`, `client_id` values

## Required params

> [!CAUTION]
> The following params **must** be specified in the url. Otherwise you will get an error

| Name        | Type     | Allowed Values                                                                                                         |
| ----------- | -------- | ---------------------------------------------------------------------------------------------------------------------- |
| `token`     | `string` | -                                                                                                                      |
| `client_id` | `number` | -                                                                                                                      |
| `env`       | `string` | [s7](https://staging7.townsquareinteractive.com/) _or_ [s5](https://staging005.townsquareinteractive.com/) _or_ `prod` |

### Example of the correct URLs with all required params by environment

| Environment | URL                                                                                                                            |
| :---------- | :----------------------------------------------------------------------------------------------------------------------------- |
| Development | `http://localhost:4321/?token=[TOKEN]&client_id=[CLIENT_ID]&env=s5`                                                            |
| Staging     | `https://client-reporting-dashboard-git-develop-townsquare-interactive.vercel.app/?token=[TOKEN]&client_id=[CLIENT_ID]&env=s5` |
| Production  | `https://client-reporting-dashboard.vercel.app/?token=[TOKEN]&client_id=[CLIENT_ID]&env=s5`                                    |

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                | Action                                           |
| :--------------------- | :----------------------------------------------- |
| `bun install`          | Installs dependencies                            |
| `bun run dev`          | Starts local dev server at `localhost:4321`      |
| `bun run start`        | Fallback to `bun run dev`                        |
| `bun run build`        | Build your production site to `./dist/`          |
| `bun run astro ...`    | Run CLI commands like `astro add`, `astro check` |
| `bun run astro --help` | Get help using the Astro CLI                     |

## How to add a new client-side page

1. Create a new folder in `/src/ui/` (like `/src/ui/HelloWorld`)
2. Create a `Page.tsx` file inside the folder that was created in step 1, and add the following content in this file

```tsx
import { withRootProvider } from '@/providers/RootProvider'

function Page() {
    return <p>New Page</p>
}

export default withRootProvider(Page)
```

3. Create a new file with `.astro` extension in `/src/pages/` (like `/src/pages/hello-world.astro`), and add the following content in this file

```astro
---
import BaseLayout, { type SlotProps } from '@/layouts/BaseLayout.astro'

/**
 * Replace [PAGE_NAME] with the name of the folder created in step 1
 * For our example, it will be `@/ui/HelloWorld/Page`
 *
 * Don't forget to delete this comment 🕺
 */
import Page from '@/ui/[PAGE_NAME]/Page'
---

<BaseLayout pageTitle="New Page Title">
    {
        (props: SlotProps) => {
            return <Page client:only="react" features={props.features} />
        }
    }
</BaseLayout>
```

4. Navigate to the `http://localhost:4321/[PAGE_NAME]?token=[TOKEN]&client_id=[CLIENT_ID]&env=[s7|s5|prod]` url to see how the new page looks like

> [!IMPORTANT]
> Please note that you **must** replace `[PAGE_NAME]` with the file name that was created in **step 3** (for our example, it will be `hello-world`)

## How to add a new server-side page

1. Create a new file with `.astro` extension in `/src/pages/` (like `/src/pages/hello-world.astro`), and add the following content in this file

```astro
---
import BaseLayout, { type SlotProps } from '@/layouts/BaseLayout.astro'

/**
 * Here you can specify variables, import files, declare Typescript for Astro.props and etc
 */
---

<BaseLayout pageTitle="New Page Title">
    {
        (props: SlotProps) => {
            return <p>New Page</p>
        }
    }
</BaseLayout>
```

2. Navigate to the `http://localhost:4321/[PAGE_NAME]?token=[TOKEN]&client_id=[CLIENT_ID]&env=[s7|s5|prod]` url to see how the new page looks like

> [!IMPORTANT]
> Please note that you **must** replace `[PAGE_NAME]` with the file name that was created in **step 1** (for our example, it will be `hello-world`)

## How to add a new feature flag for GrowthBook

1. Create a new feature flag in GrowthBook
2. Set the default value of this feature flag to `false` in GrowthBook
3. Add the created feature flag to the `growthBookFlags` variable in `src/layouts/BaseLayout.astro`
4. Add the new feature flag to `src/stores/features.ts`
5. Assign the value of the feature flag from step 4 in `src/layouts/BaseLayout.astro` using the value retrieved from GrowthBook (like we do [here](https://github.com/townsquare-interactive/monorepo/blob/main/apps/client-reporting-dashboard/src/layouts/BaseLayout.astro#L131-L137))
