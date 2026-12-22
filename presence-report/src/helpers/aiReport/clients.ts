// Prototype: server-side only, so real names stay out of the browser code. The real clients Brett suggested building with. Picked with ?client_id=<key> (it carries across pages).
export type AiReportClient = { key: string; label: string; falconId: string; sendDate: string }

export const aiReportClients: AiReportClient[] = [
    { key: 'howcroft', label: 'Howcroft & Son Custom Tile (strong month)', falconId: '115520', sendDate: '2026-12-23' },
    { key: 'liquid-lawn', label: 'Liquid Lawn Co (typical month)', falconId: '140091', sendDate: '2026-12-23' },
    { key: 'clear-glass', label: 'Clear Glass (known, not yet recommended)', falconId: '124904', sendDate: '2026-12-22' },
]

/** Unknown or missing ids (including the old "demo") fall back to the first client. */
export const resolveAiReportClient = (clientId: string | null | undefined): AiReportClient =>
    aiReportClients.find((client) => client.key === clientId) ?? aiReportClients[0]
