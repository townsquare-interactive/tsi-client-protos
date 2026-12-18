export default function hasProtocol(url: string) {
    return /^(http|https):\/\//.test(url)
}
