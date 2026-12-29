import { ReviewCard } from '@pauglam/ui'

const review = {
  text: "J'ai offert le savon à la rose à ma mère et elle est conquise. La texture est douce et le parfum tient longtemps.",
  author: 'Camille',
  date: '12 novembre 2026',
}

/** Boutique et modération */
export function Types() {
  return (
    <>
      <ReviewCard {...review} rating={5} verified />
      <ReviewCard {...review} rating={4} moderation={{ status: 'pending', onPublish: () => {}, onReject: () => {} }} />
    </>
  )
}
