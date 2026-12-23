// Prototype: converts between hex and the OKLCH format Tailwind v4 uses, like `oklch(62.3% 0.214 259.8)`
type Triple = [number, number, number]

const toLinear = (value: number) => (value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4)
const toGamma = (value: number) => (value <= 0.0031308 ? value * 12.92 : 1.055 * value ** (1 / 2.4) - 0.055)
const trim = (value: number, digits: number) => String(Number(value.toFixed(digits)))

function formatOklch([lightness, chroma, hue]: Triple) {
    const c = trim(chroma, 4)
    // Grays have no hue
    return `oklch(${trim(lightness * 100, 2)}% ${c} ${c === '0' ? 0 : trim(hue, 2)})`
}

function hexToOklch(hex: string) {
    const [r, g, b] = [1, 3, 5].map((start) => toLinear(parseInt(hex.slice(start, start + 2), 16) / 255))
    const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b)
    const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b)
    const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b)
    const a = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s
    const bb = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s

    return formatOklch([
        0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
        Math.hypot(a, bb),
        ((Math.atan2(bb, a) * 180) / Math.PI + 360) % 360,
    ])
}

function readOklch(text: string): Triple | null {
    const match = text
        .trim()
        .toLowerCase()
        .match(/^(?:oklch\(\s*)?(\d*\.?\d+)(%?)[\s,]+(\d*\.?\d+)[\s,]+(\d*\.?\d+)(?:deg)?\s*\)?$/)
    if (!match) return null

    const lightness = Number(match[1]) / (match[2] ? 100 : 1)
    const [chroma, hue] = [Number(match[3]), Number(match[4])]
    return lightness <= 1 && chroma <= 0.5 && hue <= 360 ? [lightness, chroma, hue] : null
}

/** Takes OKLCH or hex, with or without the `oklch()` or `#`. Returns `oklch(…)`, or null when it is not a color */
export function parseColor(text: string) {
    const digits = text.trim().replace(/^#/, '')
    if (/^([\da-f]{3}|[\da-f]{6})$/i.test(digits)) {
        return hexToOklch(`#${digits.length === 3 ? digits.replace(/./g, '$&$&') : digits}`)
    }
    const oklch = readOklch(text)
    return oklch && formatOklch(oklch)
}

/** The hex for an `oklch(…)` value. `isExact` is false when the color is too vivid for hex, so this is only close */
export function oklchToHex(value: string) {
    const [lightness, chroma, hue] = readOklch(value) ?? [0, 0, 0]
    const a = chroma * Math.cos((hue * Math.PI) / 180)
    const b = chroma * Math.sin((hue * Math.PI) / 180)
    const l = (lightness + 0.3963377774 * a + 0.2158037573 * b) ** 3
    const m = (lightness - 0.1055613458 * a - 0.0638541728 * b) ** 3
    const s = (lightness - 0.0894841775 * a - 1.291485548 * b) ** 3
    const channels = [
        4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
        -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
        -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
    ].map(toGamma)
    const hex = channels.map((channel) =>
        Math.round(Math.min(1, Math.max(0, channel)) * 255)
            .toString(16)
            .padStart(2, '0')
    )

    return {
        hex: `#${hex.join('').toUpperCase()}`,
        isExact: channels.every((channel) => channel > -0.002 && channel < 1.002),
    }
}
