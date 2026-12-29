import { CtaActions } from '@pauglam/ui'

const actions = [
  { label: 'Découvrir la boutique', href: '#ctaactions' },
  { label: 'Notre histoire', href: '#ctaactions' },
]

/** En ligne, centré, empilé */
export function Layouts() {
  return (
    <>
      <CtaActions actions={actions} />
      <CtaActions actions={actions} layout="row-center" size="l" />
      <CtaActions actions={actions} layout="stack" size="l" className="max-w-[360px]" />
    </>
  )
}
