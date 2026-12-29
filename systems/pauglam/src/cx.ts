/** Assemble des classes en ignorant les valeurs vides : cx('a', actif && 'b'). */
export const cx = (...classes: (string | false | null | undefined)[]) => classes.filter(Boolean).join(' ')
