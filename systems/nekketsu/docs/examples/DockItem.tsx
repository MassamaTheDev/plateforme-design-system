import { DockItem, dockApps } from '@nekketsu/ui'

/** Desktop */
export function Desktop() {
  return (
    <div data-theme="light" className="flex flex-wrap items-center gap-6 rounded-[12px] bg-[#b4b7bf] pt-14 p-6">
      <DockItem {...dockApps[0]} label="Project name" />
    </div>
  )
}
