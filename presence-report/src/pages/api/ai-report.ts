// Prototype: server-side pass-through to the AI Answers report API, so the key never reaches the browser.
// Usage: /api/ai-report?client_id=<key> (see src/helpers/aiReport/clients.ts)
import type { APIRoute } from 'astro'
import { aiReportClients, resolveAiReportClient } from '@/helpers/aiReport/clients'
import { fetchAiReport, isSampleResponse } from '@/helpers/aiReport/fetchAiReport'

export const GET: APIRoute = async ({ url }) => {
    const response = await fetchAiReport(resolveAiReportClient(url.searchParams.get('client_id')))
    const body = await response.json().catch(() => ({ error: 'unavailable' }))
    // The names in the client switcher are real, so they only go out with the real reports
    const prototypeClients = isSampleResponse(response) ? [] : aiReportClients.map(({ key, label }) => ({ key, label }))

    return new Response(JSON.stringify({ ...body, prototypeClients }), { status: response.status, headers: { 'content-type': 'application/json' } })
}
