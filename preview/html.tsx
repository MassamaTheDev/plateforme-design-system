// Version HTML de chaque exemple, pour les sites sans React.
import { renderToStaticMarkup } from 'react-dom/server'
import examples from 'virtual:system'

export const html = Object.fromEntries(
  Object.entries(examples).map(([name, module]) => [
    name,
    Object.fromEntries(Object.entries(module).map(([id, Example]) => [id, renderToStaticMarkup(<Example />)])),
  ]),
)
