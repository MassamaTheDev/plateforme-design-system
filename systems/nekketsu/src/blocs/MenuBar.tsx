import battery from '../assets/battery.svg'
import behance from '../assets/behance.svg'
import documents from '../assets/documents.svg'
import github from '../assets/github.svg'
import instagram from '../assets/instagram.svg'
import linkedin from '../assets/linkedin.svg'
import logo from '../assets/logo.svg'
import pinterest from '../assets/pinterest.svg'
import search from '../assets/search.svg'
import { LanguageToggle } from '../atoms/LanguageToggle'
import { ThemeToggle } from '../atoms/ThemeToggle'

const networks = { LinkedIn: linkedin, Behance: behance, Instagram: instagram, GitHub: github, Pinterest: pinterest }

export type MenuBarProps = {
  name: string
  menus?: string[]
  date?: string
  /** Liens des réseaux affichés à droite. */
  links?: Partial<Record<keyof typeof networks, string>>
  className?: string
}

const item = 'cursor-pointer rounded-[4px] px-[10px] whitespace-nowrap hover:bg-(--color-tint-2) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-action)'

/** Barre du site. Les menus secondaires disparaissent quand la place manque. */
export function MenuBar({ name, menus = ['File', 'Edit', 'View', 'Go', 'Window', 'History', 'Help'], date = 'Mon, Dec 28 09:41 AM', links = {}, className = '' }: MenuBarProps) {
  return (
    <header className={`@container w-full min-w-[320px] border-b border-(--color-line) bg-(--color-bar) font-sans text-[13px] leading-[1.2] text-(--color-fg) backdrop-blur-[20px] ${className}`}>
      <div className="flex h-7 items-center justify-between gap-3 overflow-hidden px-3">
        <div className="flex min-w-0 items-center">
          <img src={logo} alt="" className="mx-2 shrink-0 h-[13px] w-3 light:invert" />
          <span className="min-w-0 truncate px-[10px] font-bold">{name}</span>
          {menus.map((menu) => <button key={menu} type="button" className={`hidden @[1100px]:block ${item}`}>{menu}</button>)}
          <button type="button" aria-label="Simple version" className="shrink-0 cursor-pointer rounded-full bg-(--color-tint-2) px-[10px] py-[2px] font-semibold whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-action)">
            <img src={documents} alt="" className="size-[14px] light:invert @[700px]:hidden" />
            <span className="hidden @[700px]:inline">Simple version</span>
          </button>
          <button type="button" className={`hidden font-bold underline @[1100px]:block ${item}`}>Say Hi !</button>
        </div>
        <div className="flex shrink-0 items-center gap-3">
          <LanguageToggle />
          <ThemeToggle />
          <div className="hidden items-center gap-3 @[900px]:flex">
            {Object.entries(networks).map(([label, icon]) => (
              <a key={label} href={links[label as keyof typeof networks] ?? '#'} aria-label={label}><img src={icon} alt="" className="size-[14px] light:invert" /></a>
            ))}
            <span className="flex items-center gap-1 text-[12px]">100%<img src={battery} alt="" className="h-3 w-[26px]" /></span>
          </div>
          <img src={search} alt="" className="size-4 light:invert" />
          <span className="hidden font-medium whitespace-nowrap @[900px]:inline">{date}</span>
        </div>
      </div>
    </header>
  )
}
