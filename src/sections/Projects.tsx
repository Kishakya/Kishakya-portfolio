import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { GitHubIcon } from '../components/BrandIcons'
import { ProjectCover } from '../components/ProjectCover'
import { ProjectLinks } from '../components/ProjectLinks'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { TiltCard } from '../components/TiltCard'
import { featuredProjects, moreProjects } from '../data/projects'
import type { Project } from '../data/types'

function StatusPill({ status }: { status: Project['status'] }) {
  return status === 'Ongoing' ? (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-lavender/40 px-2.5 py-0.5 font-mono text-[11px] text-ink">
      <span className="size-1.5 animate-pulse rounded-full bg-accent" /> Ongoing
    </span>
  ) : null
}

function FeaturedRow({ project, index }: { project: Project; index: number }) {
  const flip = index % 2 === 1
  const to = `/projects/${project.slug}`
  return (
    <Reveal as="article" className="grid items-center gap-6 lg:grid-cols-12 lg:gap-0">
      <TiltCard
        accent={project.accent}
        className={`lg:col-span-7 lg:row-start-1 ${flip ? 'lg:col-start-6' : 'lg:col-start-1'}`}
      >
        <Link
          to={to}
          data-cursor="view"
          aria-label={`${project.title} case study`}
          className="group relative block overflow-hidden rounded-xl border border-line bg-surface"
        >
          <div className="aspect-[16/10] transition duration-700 ease-out group-hover:scale-[1.04]">
            <ProjectCover project={project} />
          </div>
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
            style={{ background: project.accent ?? 'var(--accent)' }}
          />
        </Link>
      </TiltCard>

      <div
        className={`relative z-10 lg:col-span-6 lg:row-start-1 ${
          flip ? 'lg:col-start-1 lg:text-left' : 'lg:col-start-7 lg:text-right'
        }`}
      >
        <p className={`flex items-center gap-3 font-mono text-xs text-accent ${flip ? '' : 'lg:justify-end'}`}>
          <span>Featured · {String(index + 1).padStart(2, '0')}</span>
          <StatusPill status={project.status} />
        </p>
        <h3 className="mt-2 font-display text-3xl sm:text-4xl">
          <Link to={to} className="transition hover:text-accent">
            {project.title}
          </Link>
        </h3>
        <p className="mt-1 text-sm text-muted">{project.tagline}</p>

        <div className="card mt-5 p-5 text-left text-[15px] leading-relaxed text-body lg:p-6">
          <p>{project.summary}</p>
          <p className="mt-3 border-t border-line pt-3 text-[13px]">
            <span className="font-semibold text-ink">My role: </span>
            {project.role}
          </p>
        </div>

        <ul className={`mt-4 flex flex-wrap gap-1.5 ${flip ? '' : 'lg:justify-end'}`} aria-label="Technologies">
          {project.tech.slice(0, 7).map((t) => (
            <li key={t} className="tag">
              {t}
            </li>
          ))}
        </ul>

        <div className={`mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 ${flip ? '' : 'lg:justify-end'}`}>
          <Link to={to} className="inline-flex items-center gap-1 text-sm font-semibold text-accent hover:underline">
            Read case study <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
          <ProjectLinks links={project.links} />
        </div>
        <p className={`mt-3 text-xs text-muted ${flip ? '' : 'lg:text-right'}`}>
          {project.type} · {project.year}
        </p>
      </div>
    </Reveal>
  )
}

function MoreCard({ project, index }: { project: Project; index: number }) {
  const repo = project.links.find((l) => l.kind === 'github')
  return (
    <Reveal as="li" delay={(index % 3) * 0.05} className="h-full">
      <article className="card card-hover gradient-border flex h-full flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <p className="font-mono text-[11px] text-accent">{project.type}</p>
          {repo && (
            <a
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink/60 transition hover:text-accent"
              aria-label={`${project.title} on GitHub (opens in a new tab)`}
            >
              <GitHubIcon className="size-[18px]" />
            </a>
          )}
        </div>
        <h4 className="mt-2 text-lg font-semibold leading-snug">{project.title}</h4>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-body">{project.summary}</p>
        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
          {project.tech.map((t) => (
            <li key={t} className="tag">
              {t}
            </li>
          ))}
        </ul>
      </article>
    </Reveal>
  )
}

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="bg-tint py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading
          id="projects"
          title="Selected projects"
          intro="Research, academic, competition and team projects. Each case study separates what I built from what my teammates built."
        />
        <div className="space-y-20 sm:space-y-28">
          {featuredProjects.map((p, i) => (
            <FeaturedRow key={p.slug} project={p} index={i} />
          ))}
        </div>

        <div className="mt-24 sm:mt-32">
          <Reveal>
            <h3 className="font-display text-3xl">More projects</h3>
            <p className="mt-2 text-sm text-muted">Internship work, coursework and smaller team contributions.</p>
          </Reveal>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {moreProjects.map((p, i) => (
              <MoreCard key={p.slug} project={p} index={i} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
