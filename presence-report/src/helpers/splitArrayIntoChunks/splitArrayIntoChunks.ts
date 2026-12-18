const splitArrayIntoChunks = <T>(array: T[], perChunk: number) => {
    if (perChunk <= 0) {
        throw new Error(`Passed incorrect value for the "perChunk" argument (allowed from 1, passed ${perChunk})`)
    }

    return array.reduce((resultArray, item, index) => {
        const chunkIndex = Math.floor(index / perChunk)

        if (!resultArray[chunkIndex]) {
            resultArray[chunkIndex] = [] // start a new chunk
        }

        resultArray[chunkIndex].push(item)

        return resultArray
    }, [] as T[][])
}

export default splitArrayIntoChunks
