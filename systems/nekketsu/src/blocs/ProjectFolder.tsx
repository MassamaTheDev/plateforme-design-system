import folderOpen from '../assets/cards/folder-open.svg'
import folder from '../assets/cards/folder.svg'
import { DeskItem, type DeskItemProps } from './ProjectItem'

export type ProjectFolderProps = DeskItemProps

/** Le dossier s'ouvre au survol, en fondu de 450 ms. */
export function ProjectFolder(props: ProjectFolderProps) {
  const img = 'absolute w-[74px] max-w-none transition-opacity duration-[450ms] motion-reduce:transition-none'
  return (
    <DeskItem {...props}>
      <img src={folder} alt="" className={`${img} group-hover:opacity-0 group-focus-visible:opacity-0`} />
      <img src={folderOpen} alt="" className={`${img} opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100`} />
    </DeskItem>
  )
}
