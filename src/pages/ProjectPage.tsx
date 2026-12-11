import { ArrowLeft, ArrowRight, CheckCircle2, Users } from 'lucide-react'
import { useEffect, type ReactNode } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ProjectCover } from '../components/ProjectCover'
import { ProjectLinks } from '../components/ProjectLinks'
import { Reveal } from '../components/Reveal'
import { featuredProjects, getProject } from '../data/projects'
import { NotFound } from './NotFound'

function Block({ label, children }: { label: string; children: ReactNode }) {
  return (
    <Reveal as="div" className="grid gap-3 border-t border-line py-10 md:grid-cols-[200px_1fr] md:gap-10">
      <h2 className="font-mono text-xs tracking-wider text-accent uppercase">{label}</h2>
      <div className="text-[16px] leading-[1.8] text-body">{children}</div>
    </Reveal>
  )
}

export function ProjectPage() {
  const { slug = '' } = useParams()
  const project = getProject(slug)

  useEffect(() => {
    window.scrollTo(0, 0)
    if (project) document.title = `${project.title} — Kishakya Gayathri`
  }, [project])

  if (!project?.caseStudy) return <NotFound />
  const cs = project.caseStudy

  const idx = featuredProjects.findIndex((p) => p.slug === project.slug)
  const next = featuredProjects[(idx + 1) % featuredProjects.length]

  return (
    <article className="pt-28 pb-20 sm:pt-32">
      <div className="container-page max-w-5xl">
        <Link to={{ pathname: '/', hash: '#projects' }} className="inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-accent">
          <ArrowLeft className="size-4" aria-hidden="true" /> All projects
        </Link>

        <header className="mt-8">
          <p className="flex flex-wrap items-center gap-2 font-mono text-xs text-accent">
            <span>{project.type}</span>
            {project.context && <span className="text-muted">· {project.context}</span>}
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight sm:text-5xl">{project.title}</h1>
          <p className="mt-3 max-w-3xl font-display text-xl text-ink/80 italic">{project.tagline}</p>

          <dl className="mt-8 grid gap-4 rounded-xl border border-line bg-tint p-5 text-sm sm:grid-cols-3">
            <div>
              <dt className="text-xs text-muted">My role</dt>
              <dd className="mt-1 font-medium text-ink">{project.role}</dd>
            </div>
            <div>
              <dt className="text-xs text-muted">Status</dt>
              <dd className="mt-1 font-medium text-ink">
                {project.status} · {project.year}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted">Links</dt>
              <dd className="mt-1">
                <ProjectLinks links={project.links} />
              </dd>
            </div>
          </dl>
        </header>

        {project.images?.length ? (
          // Real screenshots: shown uncropped at natural size (never upscaled, so they stay sharp).
          <ul className="mt-10 flex flex-col items-center gap-6">
            {project.images.map((img) => (
              <li key={img.src} className="w-fit max-w-full overflow-hidden rounded-xl border border-line bg-tint">
                <img src={img.src} alt={img.alt} loading="lazy" decoding="async" className="block h-auto max-w-full" />
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-10 overflow-hidden rounded-xl border border-line">
            <div className="aspect-[16/8]">
              <ProjectCover project={project} />
            </div>
          </div>
        )}

        <div className="mt-14">
          <Block label="Overview">
            <p>{cs.overview}</p>
          </Block>
          <Block label="Problem">
            <p>{cs.problem}</p>
          </Block>
          <Block label="Solution">
            <p>{cs.solution}</p>
          </Block>
          <Block label="Technical approach">
            <ul className="space-y-2">
              {cs.approach.map((a) => (
                <li key={a} className="relative pl-5 before:absolute before:top-[0.8em] before:left-0 before:h-px before:w-2.5 before:bg-accent">
                  {a}
                </li>
              ))}
            </ul>
          </Block>
          <Block label="My contribution">
            <div className="space-y-6">
              {cs.contributions.map((group, gi) => (
                <div key={gi}>
                  {group.heading && <h3 className="mb-2 font-semibold text-ink">{group.heading}</h3>}
                  <ul className="space-y-2">
                    {group.items.map((c) => (
                      <li key={c} className="flex gap-3">
                        <CheckCircle2 className="mt-1 size-4 shrink-0 text-accent" aria-hidden="true" />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              {cs.teamNote && (
                <p className="flex gap-3 rounded-lg border border-lavender bg-lavender/20 p-4 text-sm text-body">
                  <Users className="mt-0.5 size-4 shrink-0 text-ink" aria-hidden="true" />
                  <span>
                    <span className="font-semibold text-ink">Team context: </span>
                    {cs.teamNote}
                  </span>
                </p>
              )}
            </div>
          </Block>
          {(cs.results.length > 0 || cs.resultsNote) && (
            <Block label="Results">
              {cs.results.length > 0 && (
                <ul className="space-y-3">
                  {cs.results.map((r) => (
                    <li key={r} className="rounded-lg border border-line bg-surface p-4">
                      {r}
                    </li>
                  ))}
                </ul>
              )}
              {cs.resultsNote && <p className={cs.results.length ? 'mt-4 text-sm text-muted' : ''}>{cs.resultsNote}</p>}
            </Block>
          )}
          <Block label="Technologies">
            <ul className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <li key={t} className="tag text-xs">
                  {t}
                </li>
              ))}
            </ul>
          </Block>
        </div>

        <nav aria-label="Next project" className="mt-6 flex flex-col gap-4 border-t border-line pt-10 sm:flex-row sm:items-center sm:justify-between">
          <Link to={{ pathname: '/', hash: '#projects' }} className="btn-outline">
            <ArrowLeft className="size-4" aria-hidden="true" /> Back to projects
          </Link>
          {next && next.slug !== project.slug && (
            <Link to={`/projects/${next.slug}`} className="group text-right">
              <span className="block font-mono text-xs text-muted">Next case study</span>
              <span className="inline-flex items-center gap-2 font-display text-xl font-semibold text-ink group-hover:text-accent">
                {next.title} <ArrowRight className="size-4" aria-hidden="true" />
              </span>
            </Link>
          )}
        </nav>
      </div>
    </article>
  )
}
