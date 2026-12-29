import { Toc } from '@pauglam/ui'

/** Page À propos */
export function Default() {
  return (
    <Toc
      className="w-full"
      activeHref="#histoire"
      items={[
        { label: 'Notre histoire', href: '#histoire' },
        { label: 'Nos ingrédients', href: '#ingredients' },
        { label: 'Fabrication à la main', href: '#fabrication' },
        { label: 'Livraison et retours', href: '#livraison' },
      ]}
    />
  )
}
