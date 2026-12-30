import { Chip } from '@nekketsu/ui'

/** Dark */
export function Dark() {
  return (
    <div data-theme="dark" className="flex flex-wrap items-center gap-6 rounded-[12px] bg-(--color-solid) p-6">
      <Chip>Label</Chip>
      <Chip kind="icon">Label</Chip>
      <Chip kind="filter">Label</Chip>
      <Chip kind="filter active">Label</Chip>
      <Chip kind="project type">Label</Chip>
      <Chip kind="caption">Label</Chip>
    </div>
  )
}

/** Light */
export function Light() {
  return (
    <div data-theme="light" className="flex flex-wrap items-center gap-6 rounded-[12px] bg-(--color-card) p-6">
      <Chip>Label</Chip>
      <Chip kind="icon">Label</Chip>
      <Chip kind="filter">Label</Chip>
      <Chip kind="filter active">Label</Chip>
      <Chip kind="project type">Label</Chip>
      <Chip kind="caption">Label</Chip>
    </div>
  )
}
