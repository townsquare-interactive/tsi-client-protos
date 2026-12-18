export const getPhrasesLabel = (count: number) => {
    if (count === 1) {
        return '1 Phrase'
    }

    return `${count} Phrases`
}
