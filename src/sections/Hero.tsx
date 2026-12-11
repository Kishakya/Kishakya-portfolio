import { motion } from 'motion/react'
import { ArrowRight, Download, Mail, MapPin } from 'lucide-react'
import { GitHubIcon, LinkedInIcon } from '../components/BrandIcons'
import { NeuralBackdrop } from '../components/NeuralBackdrop'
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
        <div className="absolute -top-40 right-[-10%] h-[520px] w-[520px] rounded-full bg-lavender/35 blur-3xl dark:bg-lavender/20" />
        <div className="absolute top-40 right-[25%] h-[300px] w-[300px] rounded-full bg-blush/60 blur-3xl dark:bg-blush/10" />
        <div className="absolute top-1/3 -left-32 h-[420px] w-[420px] rounded-full bg-pale blur-3xl dark:bg-pale/50" />
      </div>

      <div className="container-page grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
        <div>
          <motion.p {...fadeUp(0)} className="eyebrow">
            {profile.hero.eyebrow}
          </motion.p>
          <motion.h1
            {...fadeUp(0.08)}
            id="hero-name"
            className="mt-4 font-display text-5xl font-semibold tracking-tight text-ink sm:text-6xl lg:text-[4.25rem] lg:leading-[1.05]"
          >
            {profile.name}
          </motion.h1>
          <motion.p
            {...fadeUp(0.16)}
            className="mt-5 max-w-xl font-display text-2xl leading-snug text-ink/85 sm:text-[1.7rem]"
          >
            {pre} <em className="text-accent">{highlight}</em> {post}
          </motion.p>
          <motion.p {...fadeUp(0.24)} className="mt-6 max-w-xl text-base leading-relaxed text-body sm:text-[17px]">
            {profile.hero.intro}
          </motion.p>

          <motion.div {...fadeUp(0.32)} className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#projects" className="btn-primary group">
              Explore my work
              <ArrowRight className="size-4 transition group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
            <a href={profile.cv} download={profile.cvFileName} className="btn-outline">
              <Download className="size-4" aria-hidden="true" />
              Download CV
            </a>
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
                <dd className="font-display text-xl font-semibold text-ink sm:text-2xl">{f.value}</dd>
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
            <div className="absolute top-6 -right-4 rounded-lg border border-line bg-surface px-3 py-2 font-mono text-[11px] text-ink shadow-lg sm:-right-8">
              <span className="mr-1.5 inline-block size-1.5 rounded-full bg-accent align-middle" />
              learning: Agentic AI
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
