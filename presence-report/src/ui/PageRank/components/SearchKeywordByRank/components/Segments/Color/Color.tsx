import { useIsDarkMode } from '@/hooks/useIsDarkMode'

type ColorProps = {
    value: {
        dark: string
        light: string
    }
}

export default function Color(props: ColorProps) {
    const { value } = props
    const isDark = useIsDarkMode()

    return (
        <div
            className="tw-w-5 tw-h-5 tw-rounded-full"
            style={{
                backgroundColor: isDark ? value.dark : value.light,
            }}
        />
    )
}
