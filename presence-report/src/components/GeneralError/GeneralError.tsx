import Error, { type ErrorEntity } from '../Error'

type GeneralErrorProps = Pick<ErrorEntity, 'errors'>

export default function GeneralError(props: GeneralErrorProps) {
    return (
        <Error
            title="We are having issues displaying your report."
            description='Please contact <a href="tel:855-463-5490">(855) 463-5490</a> or email us at <a href="mailto:clients@townsquareinteractive.com">clients@townsquareinteractive.com</a> to resolve this issue.'
            errors={props.errors}
        />
    )
}
