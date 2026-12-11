import { ExternalLink } from 'lucide-react'
import type { ExternalLink as Link } from '../data/types'
import { GitHubIcon } from './BrandIcons'

export function ProjectLinks({ links, size = 'sm' }: { links: Link[]; size?: 'sm' | 'md' }) {
  const cls =
    size === 'md'
      ? 'inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-3.5 py-2 text-sm font-medium text-ink transition hover:border-accent hover:text-accent'
      : 'inline-flex items-center gap-1.5 text-[13px] font-medium text-ink/70 transition hover:text-accent'
  return (
    <ul className="flex flex-wrap items-center gap-x-4 gap-y-2">
      {links.map((l) => (
        <li key={l.url}>
          <a href={l.url} target="_blank" rel="noopener noreferrer" className={cls}>
            {l.kind === 'github' ? <GitHubIcon className="size-4" /> : <ExternalLink className="size-4" aria-hidden="true" />}
            {l.label}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  )
}
