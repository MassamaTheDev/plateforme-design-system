import { cx } from '../cx'
import { Image } from '../atoms/Image'

export type ProfileCardProps = {
  /** Prénom ou nom. */
  name: string
  /** Fonction dans l'équipe. */
  role: string
  /** Citation, sans guillemets. */
  quote?: string
  /** Adresse de l'image. */
  image: string
  /** portrait : photo au-dessus. compact : petite photo à gauche. */
  layout?: 'portrait' | 'compact'
}

/** Présentation d'une personne de l'équipe. */
export function ProfileCard({ name, role, quote, image, layout = 'portrait' }: ProfileCardProps) {
  const portrait = layout === 'portrait'
  return (
    <article className={cx('flex w-full gap-md', portrait ? 'max-w-[320px] flex-col' : 'max-w-[400px] items-center')}>
      <Image src={image} alt={`Portrait : ${name}`} className={cx(!portrait && 'max-w-24')} />
      <div className="flex flex-1 flex-col gap-xs">
        <h3 className="type-h3">{name}</h3>
        <p className="type-small">{role}</p>
        {quote && <blockquote className="type-note">« {quote} »</blockquote>}
      </div>
    </article>
  )
}
