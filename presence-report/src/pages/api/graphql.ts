import type { APIRoute } from 'astro'

export const POST: APIRoute = async ({ request }) => {
    try {
        const body = await request.text()

        const apiKey = import.meta.env.PHOENIX_GRAPHQL_API_KEY
        const apiUrl = `${import.meta.env.PHOENIX_GRAPHQL_URL}/api/graphql`

        const response = await fetch(apiUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-Api-Key': apiKey,
            },
            body: body,
        })

        const data = await response.text()

        return new Response(data, {
            status: response.status,
            headers: {
                'Content-Type': 'application/json',
            },
        })
    } catch (error) {
        let message = 'Unknown error'

        if (error instanceof Error) {
            message = error.message
        }

        const data = JSON.stringify({
            error: 'Failed to fetch data',
            message,
        })

        return new Response(data, {
            status: 500,
            headers: {
                'Content-Type': 'application/json',
            },
        })
    }
}
