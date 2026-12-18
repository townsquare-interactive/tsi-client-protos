export default function includesString(query: string, text: string) {
    const formattedText = text.toLowerCase()
    const formattedQuery = query.toLowerCase()

    return formattedText.includes(formattedQuery)
}
