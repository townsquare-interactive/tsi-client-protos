// Prototype: a made-up client for places with no API key, like Vercel. Every name, number and answer here is invented.
// Dates count from today, so the report never looks out of date.
import { aiEngineNames, type AiEngineKey, type AiQuestion, type AiReport, type AiWorkItem } from '@/types/aiReport'

const NAME = 'Blue Ridge Plumbing & Heating'
const TOWN = 'Asheville, NC'
const ENGINES: AiEngineKey[] = ['chatgpt', 'gemini', 'aimode']
const OTHERS = ['Laurel Creek Pipe Co.', 'Summit Street Plumbing', 'Hometown Drain & Heat', 'Pine Hollow Plumbers']

/** result: only on wins. place: [position, businesses named]. Neither: the AI knew the business but missed details, or didn't name it. */
type SampleAnswer = { result?: string; place?: [number, number]; said?: string }
type SampleQuestion = Pick<AiQuestion, 'qid' | 'kind' | 'text'> & { answers: [SampleAnswer, SampleAnswer, SampleAnswer] }

const QUESTIONS: SampleQuestion[] = [
    {
        qid: 'k1',
        kind: 'by_name',
        text: `What services does ${NAME} in ${TOWN} offer?`,
        answers: [
            {
                result: 'Knew all 7 main services',
                said: `${NAME} handles plumbing repair, water heaters, drain cleaning, leak detection, repiping, furnaces and boilers for homes around Asheville.`,
            },
            {
                result: 'Knew all 7 main services',
                said: 'They are a full-service plumbing and heating company. Customers call them for water heater repair, clogged drains and furnace tune-ups.',
            },
            { said: 'The company offers plumbing repair, drain cleaning and water heater installation in the Asheville area.' },
        ],
    },
    {
        qid: 'k2',
        kind: 'by_name',
        text: `What areas does ${NAME} in ${TOWN} serve?`,
        answers: [
            {
                result: 'Knew all 6 towns you serve',
                said: 'They serve Asheville, Weaverville, Black Mountain, Fletcher, Arden and Swannanoa.',
            },
            {
                result: 'Knew all 6 towns you serve',
                said: `${NAME} works across Buncombe County, from Weaverville down to Fletcher and out to Black Mountain.`,
            },
            { result: 'Knew all 6 towns you serve', said: 'The service area covers Asheville and nearby towns, including Arden, Fletcher and Swannanoa.' },
        ],
    },
    {
        qid: 'k3',
        kind: 'by_name',
        text: `What should I know about ${NAME} in ${TOWN} before I hire them?`,
        answers: [
            {
                result: 'Had your key facts right',
                said: 'They are licensed and insured, have been in business since 1998, and give a written price before work starts.',
            },
            { said: 'Reviews mention quick arrival times and tidy work. Ask about weekend rates before you book.' },
            {
                result: 'Had your key facts right',
                said: 'A family-owned company with a 4.6-star average. They offer 24-hour emergency service and financing on larger jobs.',
            },
        ],
    },
    {
        qid: 'k4',
        kind: 'by_name',
        text: `What is the address and phone number for ${NAME} in ${TOWN}?`,
        answers: [
            { result: 'Had your name and phone right', said: `${NAME}, 214 Sample Avenue, Asheville, NC 28801. Phone: (828) 555-0142.` },
            { result: 'Had your name and phone right', said: 'You can call them at (828) 555-0142. The office is at 214 Sample Avenue in Asheville.' },
            { result: 'Had your name and phone right', said: '214 Sample Avenue, Asheville, NC 28801. (828) 555-0142. Open until 6 PM.' },
        ],
    },
    {
        qid: 'k5',
        kind: 'anchor',
        text: `Who's the best plumber in ${TOWN}?`,
        answers: [
            { place: [1, 4], said: `${NAME} is a top pick for fast response times, clear pricing and strong reviews.` },
            { place: [2, 5], said: `${NAME} is a good choice if you need plumbing and heating from the same team.` },
            { place: [1, 3], said: 'Known for same-day service and a long track record with older Asheville homes.' },
        ],
    },
    {
        qid: 'o1',
        kind: 'open',
        text: `Who does drain cleaning in ${TOWN}?`,
        answers: [
            { place: [1, 5], said: 'They clear main lines and kitchen drains, with camera inspections when a clog keeps coming back.' },
            { place: [1, 4], said: `${NAME} offers drain cleaning and hydro-jetting, often on the same day.` },
            { place: [1, 3], said: 'Offers drain cleaning with upfront pricing and evening appointments.' },
        ],
    },
    {
        qid: 'o2',
        kind: 'open',
        text: `Who installs tankless water heaters in ${TOWN}?`,
        answers: [
            { place: [1, 4], said: 'They install tankless units and have a helpful guide comparing tank and tankless models.' },
            { place: [2, 4], said: `${NAME} installs and services gas and electric tankless water heaters.` },
            {},
        ],
    },
    {
        qid: 'o3',
        kind: 'open',
        text: `Where can I find a 24-hour emergency plumber in ${TOWN}?`,
        answers: [
            { place: [2, 5], said: 'They answer emergency calls day and night, including holidays.' },
            { place: [1, 3], said: `${NAME} lists 24-hour emergency service on its website and Google profile.` },
            { place: [3, 4], said: 'Offers after-hours plumbing help across Buncombe County.' },
        ],
    },
    {
        qid: 'o4',
        kind: 'open',
        text: `Who can fix a frozen pipe in ${TOWN}?`,
        answers: [{ place: [1, 4], said: 'They repair frozen and burst pipes, and recently shared tips for protecting pipes in winter.' }, {}, {}],
    },
    {
        qid: 'o5',
        kind: 'open',
        text: `Who's the best company for furnace tune-ups in ${TOWN}?`,
        answers: [{}, { place: [2, 5], said: 'A plumbing and heating company that also does furnace tune-ups before the cold season.' }, {}],
    },
]

const ordinal = (position: number) => ['first', '2nd', '3rd', '4th', '5th', '6th'][position - 1]
const toDay = (daysFromNow: number) => new Date(Date.now() + daysFromNow * 86_400_000).toLocaleDateString('en-CA', { timeZone: 'America/New_York' })
const step = (days: number, kind: string, text: string, why: string): AiWorkItem => ({
    date: toDay(days),
    kind,
    text,
    why,
    status: days > 0 ? 'scheduled' : 'live',
})

export function getSampleReport(): AiReport {
    const questions: AiQuestion[] = QUESTIONS.map(({ answers, ...question }) => ({
        ...question,
        group: question.kind === 'by_name' ? 'knew_you' : 'recommended',
        answers: answers.map(({ result, place, said }, index) => ({
            engine: ENGINES[index],
            answerId: `sample/${question.qid}:${ENGINES[index]}`,
            answered: true,
            picture: `/api/sample-answer?id=${question.qid}:${ENGINES[index]}`,
            named: question.kind === 'by_name' || Boolean(place),
            position: place?.[0] ?? null,
            win: Boolean(result || place),
            said,
        })),
    }))

    const wins = questions.flatMap((question, row) =>
        question.answers.flatMap((answer, column) => {
            const { result, place } = QUESTIONS[row].answers[column]
            if (!answer.win) return []
            return {
                answerId: answer.answerId,
                engine: answer.engine,
                group: question.group,
                question: question.text,
                result: result ?? (place ? `Named ${ordinal(place[0])} of ${place[1]}` : ''),
                picture: answer.picture,
            }
        })
    )
    const score = (group: AiQuestion['group']) => ({
        wins: wins.filter((win) => win.group === group).length,
        asked: questions.filter((question) => question.group === group).length * ENGINES.length,
    })

    return {
        schemaVersion: 1,
        status: 'preview',
        sendDate: toDay(0),
        client: { falconId: 'sample', gpid: 'DEMO0001', name: `${NAME} LLC`, website: 'https://www.blueridgeplumbing.example', town: TOWN.toUpperCase() },
        period: { start: toDay(-30), end: toDay(0) },
        run: { askedAt: new Date(Date.now() - 6 * 86_400_000).toISOString(), engines: ENGINES },
        story: {
            boxes: [
                {
                    title: 'Recommended first',
                    body: `AI recommends Blue Ridge first for drain cleaning in ${TOWN}. It describes you as a family-owned company that is licensed and insured. It also has your phone number and hours right.`,
                },
                {
                    title: 'Moving up',
                    body: 'Your leads were 24 in the last 13 weeks, up from 19 in the 13 weeks before. Calls rose from 11 to 15 in the same time. Both numbers moved up.',
                },
                {
                    title: 'What comes next',
                    body: `Next we keep adding local pages, Google posts and FAQ answers. They will cover furnace tune-ups, frozen pipes and tankless water heaters in ${TOWN}.`,
                },
            ],
            segue: 'Here is each step we took for you, and how it helps.',
        },
        totals: {
            knewYou: score('knew_you'),
            recommended: score('recommended'),
            byEngine: Object.fromEntries(
                ENGINES.map((engine) => [engine, { wins: wins.filter((win) => win.engine === engine).length, asked: questions.length }])
            ),
        },
        wins,
        questions,
        work: [
            step(-2, 'faq', 'We added new questions and answers to your FAQ page: What to do when a pipe freezes', 'Quick answers help people choose you.'),
            step(-4, 'gbp_post', 'We posted on your Google profile: Winter pipe tips', 'It shows neighbors you can help in a cold snap.'),
            step(-9, 'local_page', `We added a new local page to your website: Drain Cleaning in ${TOWN}`, 'It gives people and AI a clear page to find.'),
            step(3, 'gbp_post', 'We posted on your Google profile: Furnace tune-ups', 'It tells people you do heating as well as plumbing.'),
            step(8, 'local_page', 'We added a new local page to your website: Tankless Water Heaters in Weaverville, NC', 'It helps nearby towns find you.'),
            step(14, 'gbp_post', 'We posted on your Google profile: 24-hour emergency service', 'It reminds people you answer day and night.'),
        ],
        inPlace: [
            '38 online directory listings',
            '14 static pages on your website',
            '6 local service-area pages',
            '9 blog posts published',
            '12 FAQs on your site',
            '4 duplicate listings removed',
            '5 incorrect listings corrected',
            '8 posts on your Google Business Profile',
        ],
        history: [],
        missing: [],
    }
}

/** What a mock screenshot shows. Null for an id that isn't in the sample report. */
export function getSampleAnswer(id: string | null) {
    const [qid, engine] = (id ?? '').split(':')
    const column = ENGINES.indexOf(engine as AiEngineKey)
    const question = QUESTIONS.find((item) => item.qid === qid)
    if (!question || column < 0) return null

    const { place, said } = question.answers[column]
    const names = OTHERS.map((name) => ({ name, text: 'A local plumbing company with good reviews.', isClient: false }))
    if (place) names.splice(place[0] - 1, 0, { name: NAME, text: said ?? '', isClient: true })

    return {
        engine: aiEngineNames[ENGINES[column]],
        question: question.text,
        intro: question.kind === 'by_name' ? (said ?? '') : 'Here are some local companies to consider:',
        list: question.kind === 'by_name' ? [] : names.slice(0, place?.[1] ?? 4),
    }
}
