import { usePhoenixGraphqlQuery } from '@/hooks/usePhoenixGraphqlQuery'
import { useClient } from '@/stores/client'

const graphqlQuery = `
    query LocalTargeting($gpId: String!) {
        clientReporting(input: {gpId: $gpId}) {
            device {
                id
                impressions_30d
                clicks_30d
                ctr_30d
                device
                tactic
            }
            geo {
                id
                city
                state
                geo_clicks
                impressions
                day
                tactic
            }
            campaign {
                id
                clicks_30d
                impressions_30d
                ctr_30d
                tactic
            }
        }
    }
`

export const useGetLocalTargetingData = () => {
    const { gpId } = useClient()

    if (!gpId) {
        throw new Error('GPID not found')
    }

    const result = usePhoenixGraphqlQuery('local-targeting', {
        query: graphqlQuery,
        variables: {
            gpId,
        },
    })

    return result
}
