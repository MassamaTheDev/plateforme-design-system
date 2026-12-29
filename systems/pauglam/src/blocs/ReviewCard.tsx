import { cx } from '../cx'
import { Badge, type BadgeVariant } from '../atoms/Badge'
import { Button } from '../atoms/Button'
import { Icon } from '../atoms/Icon'
import { Rating } from '../atoms/Rating'

export type ReviewCardProps = {
  /** Note de 0 à 5. */
  rating: number
  /** Texte de l'avis. */
  text: string
  /** Prénom de l'auteur. */
  author: string
  /** Date de l'avis. */
  date: string
  /** Affiche « Achat vérifié ». */
  verified?: boolean
  /** Modération (back-office) : statut et boutons Publier, Refuser. */
  moderation?: { status: BadgeVariant; onPublish: () => void; onReject: () => void }
  className?: string
}

/** Avis client, côté boutique ou en modération. */
export function ReviewCard({ rating, text, author, date, verified, moderation, className }: ReviewCardProps) {
  return (
    <article className={cx('flex w-full max-w-[360px] flex-col gap-md rounded-xl border border-neutral-200 bg-surface p-lg', className)}>
      <div className="flex items-center justify-between">
        <Rating value={rating} />
        {moderation && <Badge variant={moderation.status} />}
      </div>
      <p className="type-body">{text}</p>
      <div className="flex flex-col gap-xs">
        <p className="type-small">
          {author}, {date}
        </p>
        {verified && (
          <p className="type-small flex items-center gap-xs">
            <span aria-hidden className="inline-flex size-5 items-center justify-center rounded-full bg-teal-mint">
              <Icon name="check" size={14} />
            </span>
            Achat vérifié
          </p>
        )}
      </div>
      {moderation && (
        <div className="flex gap-sm">
          <Button size="xs" onClick={moderation.onPublish}>
            Publier
          </Button>
          <Button size="xs" variant="secondary-alt" onClick={moderation.onReject}>
            Refuser
          </Button>
        </div>
      )}
    </article>
  )
}
