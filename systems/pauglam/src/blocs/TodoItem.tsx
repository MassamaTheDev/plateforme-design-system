import { useId } from 'react'
import { cx } from '../cx'
import { Checkbox } from '../atoms/Checkbox'
import { NavItem } from '../atoms/NavItem'

export type TodoItemProps = {
  /** Tâche à faire. */
  task: string
  /** Échéance ou statut, sous la tâche. */
  due?: string
  /** En retard ou à traiter en premier. */
  urgent?: boolean
  /** La tâche est-elle terminée ? */
  done: boolean
  /** Reçoit le nouvel état de la case. */
  onToggle: (done: boolean) => void
  /** Affiche « Ouvrir » à droite. */
  onOpen?: () => void
}

/** Tâche à cocher (back-office). */
export function TodoItem({ task, due, urgent, done, onToggle, onOpen }: TodoItemProps) {
  const id = useId()
  return (
    <div className="flex items-center gap-md py-sm">
      <Checkbox checked={done} error={urgent && !done} aria-labelledby={id} onChange={(event) => onToggle(event.target.checked)} />
      <div className="flex min-w-0 flex-1 flex-col gap-2xs">
        <span id={id} className={cx('type-body', done && 'line-through')}>
          {task}
        </span>
        {(done || due) && <span className={cx('type-small', urgent && !done && 'text-error')}>{done ? 'Terminé' : due}</span>}
      </div>
      {onOpen && !done && (
        <NavItem onClick={onOpen} aria-label={`Ouvrir : ${task}`}>
          Ouvrir
        </NavItem>
      )}
    </div>
  )
}
