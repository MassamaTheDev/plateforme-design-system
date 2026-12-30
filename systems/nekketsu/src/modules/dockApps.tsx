import about from '../assets/dock/about.png'
import contacts from '../assets/dock/contacts.svg'
import folder from '../assets/dock/folder.png'
import gallery from '../assets/dock/gallery.png'
import links from '../assets/dock/links.svg'
import notes from '../assets/dock/notes.svg'
import stack from '../assets/dock/stack.png'
import trash from '../assets/dock/trash.png'

const tile = (className: string, children: React.ReactNode) => <span className={`absolute inset-0 overflow-hidden bg-white ${className}`}>{children}</span>
const oversize = (src: string) => <img src={src} alt="" className="absolute -top-1.5 -left-1.5 size-[72px] max-w-none" />
const full = (src: string) => <img src={src} alt="" className="absolute inset-0 size-full" />

export const dockApps = [
  { label: 'About me', icon: tile('rounded-[10px]', <img src={about} alt="" className="absolute top-[-12.39%] left-[-13.46%] h-[126.62%] w-[128.12%] max-w-none" />) },
  { label: 'My journey', icon: <img src={notes} alt="" className="absolute -top-3 -left-1 w-[68px] max-w-none" /> },
  { label: 'My stack', icon: oversize(stack) },
  { label: 'My folder', icon: oversize(folder) },
  { label: 'Gallery', icon: tile('rounded-[14px]', <img src={gallery} alt="" className="absolute top-[-2px] left-[-12px] h-[104px] w-[84px] max-w-none" />) },
  { label: 'Contacts', icon: full(contacts) },
  { label: 'Links', icon: <img src={links} alt="" className="absolute -top-1 -left-1 w-[68px] max-w-none" /> },
  { label: 'Trash', icon: full(trash) },
]
