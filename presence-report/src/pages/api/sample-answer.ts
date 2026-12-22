// Prototype: draws a mock screenshot for the made-up client, e.g. /api/sample-answer?id=k1:chatgpt. Labeled as a sample, and not styled as the real AI's page.
import type { APIRoute } from 'astro'
import { getSampleAnswer } from '@/helpers/aiReport/sampleReport'

const escapeXml = (text: string) => text.replace(/[&<>"']/g, (char) => `&#${char.charCodeAt(0)};`)

/** SVG text doesn't wrap by itself */
const wrap = (text: string, max: number) =>
    text.split(' ').reduce<string[]>((lines, word) => {
        const last = lines[lines.length - 1]
        if (last !== undefined && `${last} ${word}`.length <= max) lines[lines.length - 1] = `${last} ${word}`
        else lines.push(word)
        return lines
    }, [])

export const GET: APIRoute = ({ url }) => {
    const answer = getSampleAnswer(url.searchParams.get('id'))
    if (!answer) return new Response('Not found', { status: 404 })

    const parts: string[] = []
    let y = 64
    const line = (text: string, x: number, attributes = '') => parts.push(`<text x="${x}" y="${y}" ${attributes}>${escapeXml(text)}</text>`)

    line(answer.engine, 80, 'font-size="26" font-weight="700" fill="#0f172a"')
    parts.push('<rect x="1010" y="34" width="190" height="44" rx="22" fill="#e2e8f0"/>')
    parts.push('<text x="1105" y="63" text-anchor="middle" font-size="18" font-weight="600" fill="#475569">Sample answer</text>')

    const asked = wrap(answer.question, 48)
    parts.push(`<rect x="560" y="130" width="640" height="${asked.length * 34 + 40}" rx="24" fill="#e2e8f0"/>`)
    y = 172
    for (const text of asked) {
        line(text, 592)
        y += 34
    }

    y += 80
    for (const text of wrap(answer.intro, 88)) {
        line(text, 80)
        y += 38
    }

    answer.list.forEach(({ name, text, isClient }, index) => {
        y += 30
        if (isClient) parts.push(`<rect x="64" y="${y - 38}" width="1136" height="${wrap(text, 84).length * 36 + 62}" rx="12" fill="#cffafe"/>`)
        line(`${index + 1}. ${name}`, 80, 'font-weight="700" fill="#0f172a"')
        for (const row of wrap(text, 84)) {
            y += 36
            line(row, 112)
        }
        y += 36
    })

    const height = Math.max(720, y + 60)
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="${height}" viewBox="0 0 1280 ${height}" font-family="Helvetica, Arial, sans-serif" font-size="24" fill="#334155"><rect width="1280" height="${height}" fill="#f8fafc"/>${parts.join('')}</svg>`

    return new Response(svg, { headers: { 'content-type': 'image/svg+xml' } })
}
