// Prototype: shape of the AI Answers report API (schemaVersion 1). See Brett Boston's guide, section 3.

export type AiEngineKey = 'chatgpt' | 'gemini' | 'aimode'
export type AiGroup = 'knew_you' | 'recommended'
export type AiQuestionKind = 'by_name' | 'anchor' | 'open'

export type AiScore = { wins: number; asked: number }

export type AiWin = {
    answerId: string
    engine: AiEngineKey
    group: AiGroup
    question: string
    /** "Named first of 4", "Knew all 8 main services" */
    result: string
    picture: string | null
}

export type AiAnswer = {
    engine: AiEngineKey
    answerId: string
    answered: boolean
    picture: string | null
    named: boolean
    position: number | null
    win: boolean
    /** Prototype: "What it said about you". Not in the API yet; copied by hand from the screenshots into local-data/ */
    said?: string
}

export type AiQuestion = {
    qid: string
    kind: AiQuestionKind
    group: AiGroup
    text: string
    answers: AiAnswer[]
}

export type AiWorkItem = {
    date: string
    kind: string
    text: string
    why: string
    status: 'live' | 'scheduled'
}

export type AiReport = {
    schemaVersion: number
    status: 'final' | 'preview'
    sendDate: string
    client: { falconId: string; gpid: string; name: string; website: string; town: string }
    period: { start: string; end: string }
    run: { askedAt: string; engines: AiEngineKey[] }
    story: { boxes: { title: string; body: string }[]; segue: string } | null
    totals: { knewYou: AiScore; recommended: AiScore; byEngine: Partial<Record<AiEngineKey, AiScore>> }
    wins: AiWin[]
    questions: AiQuestion[]
    work: AiWorkItem[]
    inPlace: string[]
    history: unknown[]
    missing: string[]
    /** Prototype: choices for the client switcher, added by our own API route. Empty when the report is the made-up sample. */
    prototypeClients?: { key: string; label: string }[]
}

/** Anything the API returns that isn't a report: skipped month, not scheduled, errors. */
export type AiReportNotReady = ({ status: 'skipped'; reason?: string } | { error: string; message?: string }) & Pick<AiReport, 'prototypeClients'>

export const aiEngineNames: Record<AiEngineKey, string> = {
    chatgpt: 'ChatGPT',
    gemini: 'Gemini',
    aimode: 'Google AI Mode',
}
