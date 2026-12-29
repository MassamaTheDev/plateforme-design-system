import { Logo } from '@pauglam/ui'

/** Couleurs */
export function Default() {
  return (
    <>
      <Logo height={96} />
      <Logo type="secondary" height={96} />
      <Logo type="wordmark" height={64} />
      <Logo type="mark" height={96} />
    </>
  )
}

/** Tons rose et blanc */
export function Tones() {
  return (
    <>
      <Logo type="secondary" tone="pink" height={96} />
      <Logo type="wordmark" tone="pink" height={64} />
      <span className="flex gap-lg rounded-lg bg-inverse p-lg">
        <Logo type="secondary" tone="white" height={96} />
        <Logo type="wordmark" tone="white" height={64} />
      </span>
    </>
  )
}
