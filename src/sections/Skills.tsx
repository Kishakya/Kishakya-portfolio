import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, Sparkles } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { getProject } from '../data/projects'
import { interests, learning, skillGroups, type Skill } from '../data/skills'

function Evidence({ skill }: { skill: Skill }) {
  const items = (skill.projects ?? []).map(getProject).filter((p) => !!p)
  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: 'auto' }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.2 }}
      className="overflow-hidden"
    >
      <div className="mt-3 rounded-lg border border-accent/30 bg-accent-soft/60 px-4 py-3 text-sm">
        <span className="font-semibold text-ink">{skill.name}</span>
        <span className="text-muted"> — used in: </span>
        <ul className="mt-1 inline-flex flex-wrap gap-x-3 gap-y-1">
          {items.map((p) => {
            const repo = p.links.find((l) => l.kind === 'github')
            return (
              <li key={p.slug}>
                {p.caseStudy ? (
                  <Link to={`/projects/${p.slug}`} className="link">
                    {p.title}
                  </Link>
                ) : repo ? (
                  <a href={repo.url} target="_blank" rel="noopener noreferrer" className="link">
                    {p.title}
                  </a>
                ) : (
                  p.title
                )}
              </li>
            )
          })}
        </ul>
      </div>
    </motion.div>
  )
}

export function Skills() {
  const [selected, setSelected] = useState<{ group: string; name: string } | null>(null)

  return (
    <section id="skills" aria-labelledby="skills-title" className="bg-tint py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading
          id="skills"
          title="Skills & tools"
          intro="Technologies I have used in projects. Select a highlighted skill to see where I used it. What I'm still learning is listed separately."
        />

        <div className="grid gap-10 lg:grid-cols-2 lg:gap-x-14">
          {skillGroups.map((group, gi) => {
            const sel = selected?.group === group.title ? group.skills.find((s) => s.name === selected.name) : undefined
            return (
              <Reveal key={group.title} delay={(gi % 2) * 0.05}>
                <h3 className="mb-3 flex items-center gap-3 font-mono text-xs tracking-wider text-accent uppercase">
                  {group.title}
                  <span className="h-px flex-1 bg-line" aria-hidden="true" />
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {group.skills.map((s) => {
                    const hasEvidence = !!s.projects?.length
                    const isSel = sel?.name === s.name
                    return (
                      <li key={s.name}>
                        {hasEvidence ? (
                          <button
                            type="button"
                            onClick={() => setSelected(isSel ? null : { group: group.title, name: s.name })}
                            aria-pressed={isSel}
                            className={`rounded-lg border px-3 py-1.5 text-sm font-medium transition ${
                              isSel
                                ? 'border-accent bg-accent text-white dark:text-[#06201a]'
                                : 'border-line bg-surface text-ink hover:-translate-y-0.5 hover:border-accent hover:text-accent'
                            }`}
                          >
                            {s.name}
                          </button>
                        ) : (
                          <span className="inline-block rounded-lg border border-dashed border-line px-3 py-1.5 text-sm text-body">
                            {s.name}
                          </span>
                        )}
                      </li>
                    )
                  })}
                </ul>
                <AnimatePresence>{sel && <Evidence key={sel.name} skill={sel} />}</AnimatePresence>
              </Reveal>
            )
          })}
        </div>

        <Reveal className="mt-14 grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-lavender bg-gradient-to-br from-lavender/30 to-surface p-6">
            <h3 className="flex items-center gap-2 font-display text-lg font-semibold">
              <Sparkles className="size-4 text-accent" aria-hidden="true" /> Currently learning
            </h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {learning.map((l) => (
                <li key={l} className="rounded-full border border-lavender bg-surface px-3 py-1 text-sm text-ink">
                  {l}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-line bg-surface p-6">
            <h3 className="font-display text-lg font-semibold">Interested in exploring</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {interests.map((l) => (
                <li key={l} className="rounded-full border border-dashed border-line px-3 py-1 text-sm text-body">
                  {l}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
        <p className="mt-6 flex items-center gap-2 text-xs text-muted">
          <ArrowUpRight className="size-3.5" aria-hidden="true" />
          Solid tiles link to projects on this site; dashed tiles have no project listed here yet.
        </p>
      </div>
    </section>
  )
}
