// Prototype: server-side only. Reads the key from presence-report/.env, so never import this from browser code.
import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { aiReportClients, type AiReportClient } from './clients'
import { getSampleReport } from './sampleReport'

const json = (body: string, status = 200) => new Response(body, { status, headers: { 'content-type': 'application/json' } })

// Prototype: Brett's sample reports from Slack, saved in the git-ignored local-data/ folder at the repo root.
// Used when the live API is down or the key is missing, so the page still works offline.
async function readLocalReport(falconId: string) {
    const client = aiReportClients.find((item) => item.falconId === falconId)
    if (!client) return null
    try {
        return await readFile(resolve(process.cwd(), '..', 'local-data', `${client.key}.json`), 'utf8')
    } catch {
        return null
    }
}

type AnswerText = { questions?: { answers?: { answerId: string; said?: string }[] }[] }

// Prototype: the API has no "What it said about you" yet, so copy the hand-written ones from local-data/ onto the live report
function addSaidFromLocal(liveBody: string, localBody: string) {
    const live = JSON.parse(liveBody) as AnswerText
    const said = new Map<string, string>()
    for (const question of (JSON.parse(localBody) as AnswerText).questions ?? []) {
        for (const answer of question.answers ?? []) if (answer.said) said.set(answer.answerId, answer.said)
    }
    for (const question of live.questions ?? []) {
        for (const answer of question.answers ?? []) answer.said ??= said.get(answer.answerId)
    }
    return JSON.stringify(live)
}

async function fetchLiveReport(client: Pick<AiReportClient, 'falconId' | 'sendDate'>) {
    const base = import.meta.env.AVA_REPORT_URL
    const key = import.meta.env.AVA_REPORT_KEY
    if (!base || !key) return null

    // Keep ava=test on until Ava writes to production (per the API guide)
    const query = new URLSearchParams({ falconId: client.falconId, sendDate: client.sendDate, ava: 'test' })
    try {
        return await fetch(`${base}/api/report/v1/month?${query}`, { headers: { 'x-report-key': key } })
    } catch {
        return null
    }
}

const SAMPLE_HEADER = 'x-sample-report'
const sampleResponse = () => new Response(JSON.stringify(getSampleReport()), { headers: { 'content-type': 'application/json', [SAMPLE_HEADER]: '1' } })

export const isSampleResponse = (response: Response) => response.headers.has(SAMPLE_HEADER)

export async function fetchAiReport(client: Pick<AiReportClient, 'falconId' | 'sendDate'>) {
    // AI_REPORT_SOURCE=sample shows the made-up client, and AI_REPORT_SOURCE=local skips the API
    if (import.meta.env.AI_REPORT_SOURCE === 'sample') return sampleResponse()

    const live = import.meta.env.AI_REPORT_SOURCE === 'local' ? null : await fetchLiveReport(client)
    const local = await readLocalReport(client.falconId)

    if (live && live.status < 500) return live.ok && local ? json(addSaidFromLocal(await live.text(), local)) : live
    if (local) return json(local)
    // No key at all, like on Vercel: the made-up client. With a key, a failure still shows as one.
    if (!import.meta.env.AVA_REPORT_URL || !import.meta.env.AVA_REPORT_KEY) return sampleResponse()

    return live ?? json(JSON.stringify({ error: 'unavailable', message: 'The AI report API is down and there is no local copy in local-data/' }), 503)
}
