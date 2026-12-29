import { useState } from 'react'
import { Badge, Button, FavoriteButton, Mascot, Price, ProductCard, QuantityInput, Rating, TagFilter } from '@pauglam/ui'
import { catalog } from '../catalog'
import { Code } from '../Code'
import { photos } from '../data'

export function Home() {
  const [quantity, setQuantity] = useState(2)
  const [favorite, setFavorite] = useState(true)
  const count = (level: string) => catalog.filter((entry) => entry.level === level).length
  return (
    <div className="flex flex-col gap-3xl">
      <section className="bg-pattern-bubbles grid items-center gap-xl overflow-hidden rounded-xl bg-pink-light p-lg desktop:grid-cols-[1fr_auto] desktop:p-2xl">
        <div className="flex flex-col items-start gap-lg">
          <h1 className="type-h1">Le design system Pauglam, en React</h1>
          <p className="type-body max-w-[520px]">
            {count('Atoms')} atoms, {count('Blocs')} blocs et {count('Modules')} modules, codés à partir du fichier Figma. Chaque page montre le composant en vrai, son code et ses réglages.
          </p>
          <div className="flex flex-wrap gap-md">
            <Button href="#demarrer" size="xl">Démarrer</Button>
            <Button href="#button" size="xl" variant="secondary">Voir les composants</Button>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-lg min-[1280px]:flex-nowrap">
          <ProductCard
            name="Fleur de cerise" description="Bain moussant, 250 ml" price={8} image={photos.cerise} href="#productcard" rating={4.5} reviewCount={128}
            badge={{ variant: 'new' }} favorite={favorite} onFavorite={() => setFavorite(!favorite)} onAdd={() => {}} className="max-w-[240px]"
          />
          <div className="flex flex-col items-start gap-lg">
            <Mascot expression="content" size={104} />
            <QuantityInput value={quantity} onChange={setQuantity} max={5} />
            <Price amount={8 * quantity} type="total" size="lg" />
            <Rating value={5} />
            <div className="flex gap-sm">
              <TagFilter active>Bain</TagFilter>
              <FavoriteButton active={favorite} onClick={() => setFavorite(!favorite)} />
            </div>
            <Badge variant="limited-stock" />
          </div>
        </div>
      </section>

      <section className="grid gap-xl desktop:grid-cols-2">
        <div className="prose">
          <h2 className="type-h3">Un premier composant</h2>
          <p>Importez la feuille de style une seule fois, puis les composants dont vous avez besoin.</p>
          <p>
            Le guide <a href="#demarrer">Démarrer</a> détaille l'installation avec Vite et Next.js.
          </p>
        </div>
        <Code>{`import '@pauglam/ui/styles.css'
import { Button, Price } from '@pauglam/ui'

export function Achat() {
  return (
    <>
      <Price amount={8} size="lg" />
      <Button leadingIcon="shop-bag">
        Ajouter au panier
      </Button>
    </>
  )
}`}</Code>
      </section>
    </div>
  )
}
