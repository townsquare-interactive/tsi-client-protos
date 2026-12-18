const extractArrayEntities = <Response extends object>(data: unknown) => {
    if (!Array.isArray(data)) {
        return []
    }

    return data as Array<Response>
}

export default extractArrayEntities
