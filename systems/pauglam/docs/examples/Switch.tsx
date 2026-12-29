import { Switch } from '@pauglam/ui'

/** États */
export function States() {
  return (
    <>
      <Switch label="Recevoir les nouveautés" defaultChecked />
      <Switch label="Alerte de stock" />
      <Switch label="Indisponible" disabled />
    </>
  )
}
