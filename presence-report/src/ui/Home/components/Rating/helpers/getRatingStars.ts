export const getRatingStars = () => {
    return Array.from(new Array(5), (_, index) => index + 1)
}
