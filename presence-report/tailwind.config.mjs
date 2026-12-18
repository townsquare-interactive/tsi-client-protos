import colors from 'tailwindcss/colors'
import defaultTheme from 'tailwindcss/defaultTheme'

/** @type {import('tailwindcss').Config} */
export default {
    content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
    theme: {
        extend: {
            fontFamily: {
                sans: ['SF Pro Display', ...defaultTheme.fontFamily.sans],
            },
            fontSize: {
                '2xs': ['0.625rem', '0.9375rem'],
                '3xs': ['0.5rem', '0.75rem'],
            },
            colors: {
                base: colors.slate,
                primary: colors.cyan,
                cyan: {
                    50: '#E6F7FA',
                    100: '#B8E8F0',
                    200: '#8AD7E5',
                    300: '#5CC6D9',
                    400: '#30B4CB',
                    500: '#06A1BC',
                    600: '#02869D',
                    700: '#006A7D',
                    800: '#004D5B',
                    900: '#003038',
                    950: '#001114',
                },
                orange: {
                    50: '#FFFAF3',
                    100: '#FDE5C8',
                    200: '#FBD19C',
                    300: '#F9BC70',
                    400: '#F8A844',
                    500: '#F69318',
                    600: '#D87303',
                    700: '#B25400',
                    800: '#8B3800',
                    900: '#641F00',
                    950: '#3D0D00',
                },
            },
            borderColor: {
                primary: {
                    light: colors.slate[200],
                    dark: colors.slate[800],
                },
            },
        },
    },
    plugins: [],
    prefix: 'tw-',
}
