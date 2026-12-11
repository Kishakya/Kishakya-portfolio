import { ArrowUp, Mail } from 'lucide-react'
import { profile } from '../data/profile'
import { GitHubIcon, LinkedInIcon } from './BrandIcons'

export function Footer() {
  return (
    <footer className="border-t border-line py-10">
      <div className="container-page flex flex-col items-center justify-between gap-5 sm:flex-row">
        <div className="text-center sm:text-left">
          <p className="font-display text-lg font-semibold text-ink">{profile.name}</p>
          <p className="text-xs text-muted">
            {profile.title} · {profile.location}
          </p>
        </div>
        <div className="flex items-center gap-1">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub (opens in a new tab)" className="grid size-9 place-items-center rounded-lg text-ink/60 hover:text-accent">
            <GitHubIcon className="size-[18px]" />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn (opens in a new tab)" className="grid size-9 place-items-center rounded-lg text-ink/60 hover:text-accent">
            <LinkedInIcon className="size-[18px]" />
          </a>
          <a href={`mailto:${profile.email}`} aria-label="Email" className="grid size-9 place-items-center rounded-lg text-ink/60 hover:text-accent">
            <Mail className="size-[18px]" />
          </a>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="ml-3 inline-flex items-center gap-1.5 rounded-lg border border-line px-3 py-1.5 text-xs text-ink/70 hover:border-accent hover:text-accent"
          >
            <ArrowUp className="size-3.5" aria-hidden="true" /> Top
          </button>
        </div>
      </div>
      <p className="container-page mt-6 text-center text-xs text-muted sm:text-left">
        © {new Date().getFullYear()} {profile.name}. Designed and built with React, TypeScript and Tailwind CSS.
      </p>
    </footer>
  )
}
