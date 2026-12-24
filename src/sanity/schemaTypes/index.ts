import { type SchemaTypeDefinition } from 'sanity'

import { job } from './job'
import { project } from './project'
import { seo } from './seo'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [job, project, seo],
}
