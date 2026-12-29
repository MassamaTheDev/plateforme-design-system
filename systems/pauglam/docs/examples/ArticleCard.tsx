import { ArticleCard } from '@pauglam/ui'
import { photos } from '../data'

const article = {
  category: 'Conseils',
  title: 'Comment conserver son savon plus longtemps',
  excerpt: "Quelques gestes simples pour garder un savon doux et mousseux jusqu'à la dernière utilisation.",
  readingTime: '4 min de lecture',
  image: photos.blog,
  href: '#articlecard',
}

/** Grand format et liste */
export function Layouts() {
  return (
    <>
      <ArticleCard {...article} />
      <ArticleCard {...article} layout="list" />
    </>
  )
}
