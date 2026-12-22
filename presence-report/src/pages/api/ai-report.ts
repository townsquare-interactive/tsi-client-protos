// Prototype: server-side pass-through to the AI Answers report API, so the key never reaches the browser.
// Usage: /api/ai-report?client_id=howcroft (see src/helpers/aiReport/clients.ts)
import type { APIRoute } from 'astro'
import { resolveAiReportClient } from '@/helpers/aiReport/clients'
import { fetchAiReport } from '@/helpers/aiReport/fetchAiReport'

export const GET: APIRoute = async ({ url }) => {
    const response = await fetchAiReport(resolveAiReportClient(url.searchParams.get('client_id')))

    return new Response(await response.text(), {
        status: response.status,
        headers: { 'content-type': response.headers.get('content-type') ?? 'application/json' },
    })
}
