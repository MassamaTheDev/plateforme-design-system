import type { ComponentPropsWithoutRef } from 'react'

export type ExperienceProps = Omit<ComponentPropsWithoutRef<'article'>, 'role'> & { role: string; company: string; date: string; text: string }

/** Une expérience : rôle, entreprise, dates, description. Dessinée pour le mode sombre. */
export function Experience({ role, company, date, text, className = '', ...props }: ExperienceProps) {
  return (
    <article className={`flex w-full max-w-[333px] flex-col gap-[10px] border-b-4 border-(--color-sun) px-[5px] pb-8 font-sans text-(--color-fg) ${className}`} {...props}>
      <div>
        <h3 className="text-[23px] font-semibold">{role}</h3>
        <div className="flex justify-between gap-3 text-(--color-sun) light:text-(--color-fg)">
          <p className="text-[18px] font-semibold italic">{company}</p>
          <p className="text-[17px]">{date}</p>
        </div>
      </div>
      <p className="text-[14.5px] font-light">{text}</p>
    </article>
  )
}
