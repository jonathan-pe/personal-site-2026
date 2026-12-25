import { createClient } from 'next-sanity'

import { apiVersion, dataset, projectId } from '../env'

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  // Up to a minute behind, which is fine because pages refresh every five.
  useCdn: true,
})
