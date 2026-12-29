import { useState } from 'react'
import { ImageUpload } from '@pauglam/ui'
import { photos } from '../data'

const handlers = { onFiles: () => {}, onRemove: () => {}, onReorder: () => {} }

/** Tri et suppression */
export function Loaded() {
  const [images, setImages] = useState([
    { id: 'a', name: 'savon-rose-face.jpg', src: photos.rose },
    { id: 'b', name: 'savon-lait-avoine.jpg', src: photos.avoine },
    { id: 'c', name: 'coffret.jpg', src: photos.coffret },
  ])
  return (
    <ImageUpload
      images={images}
      onFiles={(files) => setImages([...images, ...files.map((file) => ({ id: crypto.randomUUID(), name: file.name, src: URL.createObjectURL(file) }))])}
      onRemove={(id) => setImages(images.filter((image) => image.id !== id))}
      onReorder={(from, to) => {
        const next = [...images]
        next.splice(to, 0, ...next.splice(from, 1))
        setImages(next)
      }}
    />
  )
}

/** Vide, envoi en cours, erreur */
export function States() {
  return (
    <>
      <ImageUpload images={[]} {...handlers} />
      <ImageUpload images={[]} {...handlers} uploading={{ name: 'savon-rose-face.jpg', progress: 60 }} onCancel={() => {}} />
      <ImageUpload images={[]} {...handlers} error="Le fichier dépasse 5 Mo. Choisissez une image plus légère ou compressez-la." />
    </>
  )
}
