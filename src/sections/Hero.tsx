import { motion } from 'motion/react'
import { ArrowRight, Download, Mail, MapPin } from 'lucide-react'
import { GitHubIcon, LinkedInIcon } from '../components/BrandIcons'
import { Magnetic } from '../components/Magnetic'
import { NeuralBackdrop } from '../components/NeuralBackdrop'
import { TypedRoles } from '../components/TypedRoles'
import { profile } from '../data/profile'

const ease = [0.22, 1, 0.36, 1] as const
const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease, delay },
})

export function Hero() {
  const [pre, highlight, post] = profile.hero.headline
  return (
    <section id="top" aria-labelledby="hero-name" className="relative overflow-hidden pt-28 pb-20 sm:pt-32 lg:pt-36 lg:pb-28">
      {/* soft pastel wash — lavender & blush kept very faint */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,black_60%,transparent)]">
        <div className="orb-a absolute -top-40 right-[-10%] h-[520px] w-[520px] rounded-full bg-lavender/35 blur-3xl dark:bg-lavender/20" />
        <div className="orb-b absolute top-40 right-[25%] h-[300px] w-[300px] rounded-full bg-blush/60 blur-3xl dark:bg-blush/10" />
        <div className="orb-c absolute top-1/3 -left-32 h-[420px] w-[420px] rounded-full bg-pale blur-3xl dark:bg-pale/50" />
      </div>

      <div className="container-page grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
        <div>
          <motion.p {...fadeUp(0)} className="eyebrow flex h-5 items-center">
            <TypedRoles roles={profile.hero.roles} />
          </motion.p>
          <h1 id="hero-name" className="mt-4 font-display text-[3.4rem] leading-[1.02] text-ink sm:text-7xl lg:text-[5.25rem]">
            {profile.name.split(' ').map((word, i) => (
              <span key={word} className="mr-[0.22em] inline-block overflow-hidden pb-[0.08em] align-bottom last:mr-0">
                <motion.span
                  className="inline-block"
                  initial={{ y: '105%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, ease, delay: 0.1 + i * 0.12 }}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.p
            {...fadeUp(0.16)}
            className="mt-5 max-w-xl font-display text-[1.75rem] leading-snug text-ink/85 sm:text-[2rem]"
          >
            {pre} <em className="text-accent">{highlight}</em> {post}
          </motion.p>
          <motion.p {...fadeUp(0.24)} className="mt-6 max-w-xl text-base leading-relaxed text-body sm:text-[17px]">
            {profile.hero.intro}
          </motion.p>

          <motion.div {...fadeUp(0.32)} className="mt-9 flex flex-wrap items-center gap-3">
            <Magnetic>
              <a href="#projects" className="btn-primary group shadow-[0_10px_30px_-12px_rgb(15_139_114/0.7)]">
                Explore my work
                <ArrowRight className="size-4 transition group-hover:translate-x-0.5" aria-hidden="true" />
              </a>
            </Magnetic>
            <Magnetic>
              <a href={profile.cv} download={profile.cvFileName} className="btn-outline">
                <Download className="size-4" aria-hidden="true" />
                Download CV
              </a>
            </Magnetic>
            <span className="mx-1 hidden h-6 w-px bg-line sm:block" aria-hidden="true" />
            <div className="flex items-center gap-1">
              <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile (opens in a new tab)" className="grid size-10 place-items-center rounded-lg text-ink/70 transition hover:bg-tint hover:text-accent">
                <GitHubIcon />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile (opens in a new tab)" className="grid size-10 place-items-center rounded-lg text-ink/70 transition hover:bg-tint hover:text-accent">
                <LinkedInIcon />
              </a>
              <a href={`mailto:${profile.email}`} aria-label={`Email ${profile.email}`} className="grid size-10 place-items-center rounded-lg text-ink/70 transition hover:bg-tint hover:text-accent">
                <Mail className="size-5" />
              </a>
            </div>
          </motion.div>

          <motion.dl {...fadeUp(0.4)} className="mt-12 grid max-w-lg grid-cols-3 divide-x divide-line rounded-xl border border-line bg-surface/70 backdrop-blur-sm">
            {profile.quickFacts.map((f) => (
              <div key={f.label} className="px-4 py-3.5 sm:px-5">
                <dt className="sr-only">{f.label}</dt>
                <dd className="font-display text-[1.75rem] text-ink sm:text-[2rem]">{f.value}</dd>
                <dd className="mt-0.5 text-[11px] leading-tight text-muted sm:text-xs">{f.label}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease, delay: 0.15 }}
          className="relative mx-auto w-full max-w-[400px]"
        >
          <NeuralBackdrop className="absolute top-1/2 left-1/2 -z-10 w-[150%] max-w-none -translate-x-1/2 -translate-y-1/2 opacity-80 dark:opacity-60" />
          <div className="relative">
            <div aria-hidden="true" className="absolute -inset-6 -z-10 overflow-hidden rounded-[2rem] opacity-60 blur-2xl dark:opacity-45">
              <div className="spin-slow absolute top-1/2 left-1/2 aspect-square w-[160%] -translate-x-1/2 -translate-y-1/2 bg-[conic-gradient(from_0deg,var(--accent),var(--lavender),var(--blush),var(--pale),var(--accent))]" />
            </div>
            <div aria-hidden="true" className="absolute inset-0 translate-x-4 translate-y-4 rounded-2xl border-2 border-accent/50" />
            <picture>
              <source type="image/webp" srcSet={`${profile.photo.webpSmall} 480w, ${profile.photo.webp} 960w`} sizes="(min-width: 1024px) 400px, 80vw" />
              <img
                src={profile.photo.jpg}
                alt={profile.photo.alt}
                width={960}
                height={1200}
                fetchPriority="high"
                className="relative aspect-[4/5] w-full rounded-2xl object-cover shadow-[0_30px_60px_-30px_rgb(20_45_78/0.45)]"
              />
            </picture>
            <div className="absolute -bottom-5 -left-5 flex items-center gap-2 rounded-lg border border-line bg-surface px-3 py-2 text-xs text-ink shadow-lg sm:-left-8">
              <MapPin className="size-3.5 text-accent" aria-hidden="true" />
              {profile.location}
            </div>
            <div className="absolute -right-3 -bottom-5 rounded-lg border border-line bg-surface px-3 py-2 font-mono text-[11px] text-ink shadow-lg sm:-right-6">
              <span className="mr-1.5 inline-block size-1.5 rounded-full bg-accent align-middle" />
              learning: Agentic AI
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
