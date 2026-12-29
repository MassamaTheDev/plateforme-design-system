import { TodoItem, type TodoItemProps } from '../blocs/TodoItem'

export type TodoListProps = {
  /** Titre. */
  title: string
  /** Tâches, avec un id unique chacune. Une liste vide affiche un message. */
  items: (Omit<TodoItemProps, 'onToggle' | 'onOpen'> & { id: string })[]
  /** Reçoit l'id de la tâche et son nouvel état. */
  onToggle: (id: string, done: boolean) => void
  /** Reçoit l'id de la tâche à ouvrir. */
  onOpen?: (id: string) => void
}

/** Tâches du jour (back-office), avec un message quand tout est à jour. */
export function TodoList({ title, items, onToggle, onOpen }: TodoListProps) {
  return (
    <section className="flex w-full max-w-[560px] flex-col gap-md rounded-xl border border-neutral-200 bg-surface p-lg">
      <div className="flex items-center justify-between border-b border-neutral-200 pb-md">
        <h2 className="type-h3">{title}</h2>
        <p role="status" className="type-small">
          {items.filter((item) => !item.done).length} en cours
        </p>
      </div>
      {items.length === 0 ? (
        <div className="flex flex-col items-center gap-xs px-md py-lg text-center">
          <p className="type-strong">Tout est à jour</p>
          <p className="type-small">Aucune tâche en attente pour le moment.</p>
        </div>
      ) : (
        <ul className="flex flex-col gap-sm">
          {items.map(({ id, ...item }) => (
            <li key={id}>
              <TodoItem {...item} onToggle={(done) => onToggle(id, done)} onOpen={onOpen && (() => onOpen(id))} />
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
