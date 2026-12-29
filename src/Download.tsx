import { useState, type ReactNode } from 'react'

type ClaudeHost = { use(name: 'downloads'): Promise<{ save(file: { filename: string; data: Blob }): Promise<unknown> } | null> }
/** Présent quand la page est publiée comme artifact Claude, où les liens de téléchargement sont bloqués. */
export const claudeHost = (window as { claude?: ClaudeHost }).claude

export function Download({ url, className, children }: { url: string; className?: string; children: ReactNode }) {
  const [failed, setFailed] = useState(false)
  const filename = url.split('/').at(-1)!
  if (!claudeHost) return <a href={url} download className={className}>{children}</a>
  const save = async () => {
    try {
      const response = await fetch(url)
      const downloads = await claudeHost!.use('downloads')
      if (!response.ok || !downloads) throw new Error('indisponible')
      await downloads.save({ filename, data: await response.blob() })
    } catch {
      setFailed(true)
    }
  }
  return <button type="button" onClick={save} className={className}>{failed ? 'Unavailable here' : children}</button>
}
