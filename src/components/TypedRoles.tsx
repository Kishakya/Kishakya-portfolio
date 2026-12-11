import { useReducedMotion } from 'motion/react'
import { useEffect, useState } from 'react'

/** Types and deletes each role in turn. Screen readers get the full list once. */
export function TypedRoles({ roles }: { roles: readonly string[] }) {
  const reduced = useReducedMotion()
  const [i, setI] = useState(0)
  const [text, setText] = useState(reduced ? roles[0] : '')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (reduced) return
    const full = roles[i]
    let delay = deleting ? 28 : 55
    if (!deleting && text === full) delay = 1800
    if (deleting && text === '') delay = 350
    const t = setTimeout(() => {
      if (!deleting && text === full) setDeleting(true)
      else if (deleting && text === '') {
        setDeleting(false)
        setI((n) => (n + 1) % roles.length)
      } else setText(deleting ? full.slice(0, text.length - 1) : full.slice(0, text.length + 1))
    }, delay)
    return () => clearTimeout(t)
  }, [text, deleting, i, roles, reduced])

  return (
    <span className="inline-flex items-center">
      <span className="sr-only">{roles.join(', ')}</span>
      <span aria-hidden="true" className="text-accent/60">&gt;&nbsp;</span>
      <span aria-hidden="true">{text}</span>
      <span aria-hidden="true" className="ml-0.5 inline-block h-[1.05em] w-[2px] animate-pulse bg-accent" />
    </span>
  )
}
