import Button from '@/components/Button'
import { useHeaderLinks } from './hooks/useHeaderLinks'

export default function MobileLinks() {
    const links = useHeaderLinks()

    return (
        <div className="tw-grow tw-flex tw-flex-col tw-gap-y-3">
            {links.map((link) => (
                <Button key={`mobile-${link.href}`} as="a" href={link.href} variant="primary" type={link.isActive ? 'standart' : 'ghost'}>
                    {link.label}
                </Button>
            ))}
        </div>
    )
}
