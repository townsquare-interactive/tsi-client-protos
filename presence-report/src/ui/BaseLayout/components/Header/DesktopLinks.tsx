import Button from '@/components/Button'
import { useHeaderLinks } from './hooks/useHeaderLinks'

export default function DesktopLinks() {
    const links = useHeaderLinks()

    return (
        <div className="tw-hidden md:tw-flex tw-gap-2.5">
            {links.map((link) => {
                return (
                    <Button
                        key={`desktop-${link.href}`}
                        as="a"
                        href={link.href}
                        size="sm"
                        variant={link.isActive ? 'light' : 'primary'}
                        type={link.isActive ? 'standart' : 'ghost'}
                        className={
                            link.isActive
                                ? 'tw-text-slate-900'
                                : 'tw-text-white dark:tw-text-slate-900 hover:tw-bg-slate-700 hover:tw-border-slate-700 dark:hover:tw-bg-slate-200 dark:hover:tw-border-slate-200 active:tw-bg-slate-500 active:tw-border-slate-500 dark:active:tw-bg-slate-500 dark:active:tw-border-slate-500'
                        }
                    >
                        {link.label}
                    </Button>
                )
            })}
        </div>
    )
}
