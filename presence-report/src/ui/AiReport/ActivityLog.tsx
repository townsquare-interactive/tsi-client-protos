// Prototype: small activity log beside the v2 intro. Just a title and a date per step, to start.
import clsx from 'clsx'
import Card from '@/components/Card'
import type { AiReport, AiWorkItem } from '@/types/aiReport'

/** The API's titles are full sentences ("We posted on your Google profile: Backsplashes"), so swap the opening for a short label */
const KIND_LABEL: Record<string, string> = {
    gbp_post: 'Google post',
    local_page: 'New local page',
    faq: 'New FAQ answers',
}

const getTitle = ({ kind, text }: AiWorkItem) => {
    const label = KIND_LABEL[kind]
    const topicStart = text.indexOf(': ')

    return label && topicStart > -1 ? `${label}: ${text.slice(topicStart + 2)}` : text
}

const formatDate = (date: string) => new Date(`${date}T12:00:00Z`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' })

/** Finished steps newest first, then scheduled ones soonest first */
export const getActivity = (report: AiReport) => ({
    done: report.work.filter(({ status }) => status === 'live').sort((a, b) => b.date.localeCompare(a.date)),
    upcoming: report.work.filter(({ status }) => status === 'scheduled').sort((a, b) => a.date.localeCompare(b.date)),
})

function Steps({ items, pastDatesAsTbd = false }: { items: AiWorkItem[]; pastDatesAsTbd?: boolean }) {
    const today = new Date().toLocaleDateString('en-CA') // YYYY-MM-DD

    return (
        <ul className="tw-mt-2 tw-space-y-3 tw-rounded-lg tw-bg-cyan-100/40 dark:tw-bg-slate-900 tw-p-4">
            {items.map((item) => (
                <li key={`${item.date}-${item.text}`} className="tw-flex tw-items-baseline tw-justify-between tw-gap-6 tw-text-sm">
                    <span className="tw-text-slate-600 dark:tw-text-slate-300">{getTitle(item)}</span>
                    {pastDatesAsTbd && item.date < today ? (
                        <span className="tw-shrink-0 tw-text-slate-500 dark:tw-text-slate-400">TBD</span>
                    ) : (
                        <time dateTime={item.date} className="tw-shrink-0 tw-text-slate-500 dark:tw-text-slate-400">
                            {formatDate(item.date)}
                        </time>
                    )}
                </li>
            ))}
        </ul>
    )
}

const Subhead = ({ children }: { children: string }) => (
    <h4 className="tw-text-xs tw-font-semibold tw-uppercase tw-tracking-wide tw-text-slate-400">{children}</h4>
)

export default function ActivityLog({ done, upcoming }: ReturnType<typeof getActivity>) {
    // same gradient fill as the Bookings & Communication card (.bg-gradient in global.css)
    return (
        <Card.Container data-activity-log className="tw-p-6 sm:tw-px-8 tw-bg-transparent bg-gradient">
            <h3 className="tw-mb-4 tw-font-semibold tw-text-slate-900 dark:tw-text-white">What We’re Working On</h3>
            {done.length > 0 && (
                <>
                    <Subhead>Latest updates</Subhead>
                    <Steps items={done} />
                </>
            )}

            {upcoming.length > 0 && (
                <div className={clsx(done.length > 0 && 'tw-mt-5')}>
                    <Subhead>Coming up</Subhead>
                    {/* A scheduled step can be running late; a past date under "Coming up" would read as a mistake, so it shows TBD */}
                    <Steps items={upcoming} pastDatesAsTbd />
                </div>
            )}
        </Card.Container>
    )
}
