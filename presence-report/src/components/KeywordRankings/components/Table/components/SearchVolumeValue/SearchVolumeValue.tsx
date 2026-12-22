import isSearchVolumeAvailable from '@/helpers/isSearchVolumeAvailable'
import normalizeToCompactNumber from '@/helpers/normalizers/normalizeToCompactNumber'

type Props = {
    value: number | null
    short?: boolean
}

export default function SearchVolumeValue(props: Props) {
    const { value, short } = props

    if (isSearchVolumeAvailable(value)) {
        return normalizeToCompactNumber(value)
    }

    return (
        <div className="tw-text-base-600 dark:tw-text-base-300 tw-font-normal tw-uppercase tw-text-3xs">
            {short ? (
                'Not Available'
            ) : (
                <>
                    <p>No Search</p>
                    <p>Volume Available</p>
                </>
            )}
        </div>
    )
}
