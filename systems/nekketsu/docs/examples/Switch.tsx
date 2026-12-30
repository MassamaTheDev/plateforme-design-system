import { Switch } from '@nekketsu/ui'

/** Dark */
export function Dark() {
  return (
    <div data-theme="dark" className="flex flex-wrap items-center gap-6 rounded-[12px] bg-(--color-solid) p-6">
      <Switch label="Off" />
      <Switch label="On" defaultChecked />
      <Switch label="Off, disabled" disabled />
      <Switch label="On, disabled" defaultChecked disabled />
    </div>
  )
}

/** Light */
export function Light() {
  return (
    <div data-theme="light" className="flex flex-wrap items-center gap-6 rounded-[12px] bg-(--color-card) p-6">
      <Switch label="Off" />
      <Switch label="On" defaultChecked />
      <Switch label="Off, disabled" disabled />
      <Switch label="On, disabled" defaultChecked disabled />
    </div>
  )
}
