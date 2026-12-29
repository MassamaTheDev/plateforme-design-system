import { useState } from 'react'

/** Bloc de code avec bouton Copier. */
export function Code({ children }: { children: string }) {
  const [copied, setCopied] = useState(false)
  const copy = () =>
    navigator.clipboard.writeText(children).then(
      () => {
        setCopied(true)
        setTimeout(() => setCopied(false), 1500)
      },
      () => setCopied(false),
    )
  return (
    <div className="relative w-full min-w-0">
      <pre tabIndex={0}>
        <code>{children}</code>
      </pre>
      <button type="button" onClick={copy} className="type-small absolute top-sm right-sm min-h-9 rounded-xs bg-pink-light px-3 text-primary hover:bg-brand">
        {copied ? 'Copié' : 'Copier'}
      </button>
    </div>
  )
}
