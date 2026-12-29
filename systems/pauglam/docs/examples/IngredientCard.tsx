import { IngredientCard } from '@pauglam/ui'
import { photos } from '../data'

/** Quatre ingrédients */
export function Default() {
  return (
    <>
      <IngredientCard name="Karité" benefit="Nourrit et protège la peau" image={photos.karite} />
      <IngredientCard name="Coco" benefit="Adoucit et parfume" image={photos.coco} />
      <IngredientCard name="Cacao" benefit="Assouplit la peau" image={photos.cacao} />
      <IngredientCard name="Avoine" benefit="Apaise les peaux sensibles" image={photos.laitAvoine} />
    </>
  )
}
