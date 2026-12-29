import { useId, useRef, useState, type DragEvent, type ReactNode } from 'react'
import { cx } from '../cx'
import { Button } from '../atoms/Button'
import { Icon } from '../atoms/Icon'
import { Mascot } from '../atoms/Mascot'
import { ImageThumb } from '../blocs/ImageThumb'

export type UploadedImage = { id: string; name: string; src: string }

export type ImageUploadProps = {
  /** Images déjà envoyées. La première est l'image principale. */
  images: UploadedImage[]
  /** Reçoit les fichiers choisis ou déposés. La vérification du poids reste à l'application. */
  onFiles: (files: File[]) => void
  /** Reçoit l'id de l'image à supprimer. */
  onRemove: (id: string) => void
  /** Déplace une image d'une position à une autre. */
  onReorder: (from: number, to: number) => void
  /** Envoi en cours. */
  uploading?: { name: string; progress: number }
  /** Annule l'envoi en cours. */
  onCancel?: () => void
  /** Erreur du dernier envoi. */
  error?: string
  /** Nombre maximal d'images. */
  max?: number
}

/** Envoi des photos d'un produit (back-office) : dépôt, progression, tri et erreur. */
export function ImageUpload({ images, onFiles, onRemove, onReorder, uploading, onCancel, error, max = 8 }: ImageUploadProps) {
  const input = useRef<HTMLInputElement>(null)
  const helpId = useId()
  const [over, setOver] = useState(false)
  const [dragged, setDragged] = useState<number | null>(null)
  const browse = () => input.current?.click()

  const drop = (event: DragEvent) => {
    event.preventDefault()
    setOver(false)
    const files = [...event.dataTransfer.files].filter((file) => file.type.startsWith('image/'))
    if (files.length > 0) onFiles(files)
  }

  let content: ReactNode
  let frame = 'border-2 border-dashed border-strong'

  if (error) {
    frame = 'border-2 border-dashed border-error'
    content = (
      <div role="alert" className="flex flex-col items-center gap-md text-center">
        <Mascot expression="ko" size={72} />
        <p className="type-strong">Envoi impossible</p>
        <p className="type-small text-error">{error}</p>
        <Button size="xs" variant="secondary" onClick={browse}>
          Réessayer
        </Button>
      </div>
    )
  } else if (uploading) {
    content = (
      <div className="flex flex-col gap-md">
        <div className="flex items-center gap-md">
          <span aria-hidden className="size-16 shrink-0 rounded-md bg-pink-light" />
          <div className="flex min-w-0 flex-1 flex-col gap-2xs">
            <p className="type-strong truncate">{uploading.name}</p>
            <p className="type-small">Envoi en cours, {uploading.progress} %</p>
          </div>
          {onCancel && (
            <Button size="xs" variant="secondary-alt" onClick={onCancel}>
              Annuler
            </Button>
          )}
        </div>
        <div role="progressbar" aria-label={`Envoi de ${uploading.name}`} aria-valuenow={uploading.progress} aria-valuemin={0} aria-valuemax={100} className="h-2 overflow-hidden rounded-full bg-neutral-200">
          <div className="h-full rounded-full bg-teal-mint transition-[width]" style={{ width: `${uploading.progress}%` }} />
        </div>
      </div>
    )
  } else if (images.length > 0) {
    frame = 'border border-neutral-200'
    content = (
      <div className="flex flex-col items-start gap-md">
        <div className="flex w-full items-center justify-between">
          <h3 className="type-strong">Photos du produit</h3>
          <p className="type-small">
            {images.length} sur {max}
          </p>
        </div>
        <ul className="flex flex-wrap gap-md">
          {images.map((image, i) => (
            <li
              key={image.id}
              draggable
              tabIndex={0}
              aria-label={`${image.name}, position ${i + 1}`}
              aria-describedby={helpId}
              className="cursor-grab rounded-sm"
              onDragStart={() => setDragged(i)}
              onDragOver={(event) => event.preventDefault()}
              onDrop={(event) => {
                event.stopPropagation()
                event.preventDefault()
                if (dragged !== null && dragged !== i) onReorder(dragged, i)
                setDragged(null)
              }}
              onKeyDown={(event) => {
                if (event.target !== event.currentTarget) return
                if (event.key === 'ArrowLeft' && i > 0) onReorder(i, i - 1)
                if (event.key === 'ArrowRight' && i < images.length - 1) onReorder(i, i + 1)
              }}
            >
              <ImageThumb src={image.src} name={image.name} main={i === 0} onRemove={() => onRemove(image.id)} />
            </li>
          ))}
        </ul>
        <p id={helpId} className="type-small">
          Glissez les images, ou utilisez les flèches du clavier, pour les réorganiser. La première est l'image principale.
        </p>
        {images.length < max && (
          <Button size="xs" variant="secondary" onClick={browse}>
            Ajouter des images
          </Button>
        )}
      </div>
    )
  } else {
    content = (
      <div className="flex flex-col items-center gap-md text-center">
        <span className="inline-flex size-16 items-center justify-center rounded-full bg-pink-light">
          <Icon name="image" size={32} />
        </span>
        <p className="type-strong">Glissez vos images ici</p>
        <p className="type-small">ou</p>
        <Button size="xs" variant="secondary" onClick={browse}>
          Parcourir mes fichiers
        </Button>
        <p className="type-small">JPG, PNG ou WebP, 5 Mo maximum</p>
      </div>
    )
  }

  return (
    <section
      aria-label="Images du produit"
      onDragOver={(event) => {
        event.preventDefault()
        if (dragged === null) setOver(true)
      }}
      onDragLeave={() => setOver(false)}
      onDrop={drop}
      className={cx('w-full max-w-[480px] rounded-xl p-panel transition-colors', over ? 'bg-pink-50' : 'bg-surface', frame)}
    >
      <input
        ref={input}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        multiple
        hidden
        onChange={(event) => {
          const files = [...(event.target.files ?? [])]
          if (files.length > 0) onFiles(files)
          // Vider le champ permet de choisir à nouveau le même fichier.
          event.target.value = ''
        }}
      />
      {content}
    </section>
  )
}
