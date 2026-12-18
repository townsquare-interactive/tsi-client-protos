import hasProtocol from '../hasProtocol'

export default function parseUrl(link: string | null) {
    if (!link) {
        return null
    }

    try {
        if (!hasProtocol(link)) {
            link = `https://${link}`
        }

        return new URL(link)
    } catch (error) {
        return null
    }
}
