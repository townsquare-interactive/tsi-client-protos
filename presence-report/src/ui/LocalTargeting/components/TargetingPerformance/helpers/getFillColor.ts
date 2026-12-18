export const getFillColor = (darkModeColor: string, lightModeColor: string) => {
    const isDarkMode = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches

    return isDarkMode ? darkModeColor : lightModeColor
}
