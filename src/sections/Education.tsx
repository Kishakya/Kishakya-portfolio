import { Award, GraduationCap, Rocket, Trophy } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { achievements, education } from '../data/education'

const achievementIcons = [Award, Rocket, Trophy]

export function Education() {
  const [uni, school] = education
  return (
    <section id="education" aria-labelledby="education-title" className="py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading id="education" title="Education & achievements" />

        <div className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
          <Reveal className="card relative overflow-hidden p-7 sm:p-9">
            <div aria-hidden="true" className="absolute -top-16 -right-16 size-56 rounded-full bg-pale blur-2xl" />
            <div className="relative">
              <span className="grid size-12 place-items-center rounded-xl bg-ink text-bg">
                <GraduationCap className="size-6" aria-hidden="true" />
              </span>
              <p className="mt-6 font-mono text-xs text-muted">{uni.period}</p>
              <h3 className="mt-1 font-display text-2xl font-semibold sm:text-[1.7rem]">{uni.institution}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-body">{uni.degree}</p>
              <p className="mt-1 text-sm text-muted">
                {uni.location} · {uni.status}
              </p>
              <dl className="mt-7 grid grid-cols-2 gap-3 sm:max-w-md">
                <div className="rounded-lg bg-accent-soft p-4">
                  <dt className="text-xs text-muted">Cumulative GPA</dt>
                  <dd className="font-display text-3xl font-semibold text-accent">3.86</dd>
                </div>
                <div className="rounded-lg bg-lavender/30 p-4">
                  <dt className="text-xs text-muted">Dean's List</dt>
                  <dd className="font-display text-3xl font-semibold text-ink">3×</dd>
                </div>
              </dl>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="card flex flex-col justify-between p-7">
            <div>
              <p className="font-mono text-xs text-muted">{school.period}</p>
              <h3 className="mt-1 font-display text-xl font-semibold">{school.institution}</h3>
              <p className="mt-2 text-[15px] text-body">{school.degree}</p>
              <p className="mt-1 text-sm text-muted">{school.location}</p>
            </div>
          </Reveal>
        </div>

        <h3 className="mt-14 mb-5 font-mono text-xs tracking-wider text-muted uppercase">Achievements</h3>
        <ul className="grid gap-4 md:grid-cols-3">
          {achievements.map((a, i) => {
            const Icon = achievementIcons[i % achievementIcons.length]
            return (
              <Reveal as="li" key={a.title} delay={i * 0.06} className="card card-hover flex flex-col p-6">
                <div className="flex items-center justify-between">
                  <span className="grid size-10 place-items-center rounded-lg bg-accent-soft text-accent">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="rounded-full bg-blush px-2.5 py-0.5 font-mono text-[11px] text-ink dark:text-ink">{a.badge}</span>
                </div>
                <h4 className="mt-4 font-display text-lg font-semibold">{a.title}</h4>
                <p className="mt-0.5 text-xs font-medium text-accent">{a.org}</p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-body">{a.detail}</p>
                {'project' in a && a.project && (
                  <Link to={`/projects/${a.project}`} className="link mt-4 text-sm">
                    See the project
                  </Link>
                )}
              </Reveal>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
