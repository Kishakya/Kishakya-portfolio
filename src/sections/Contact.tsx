import { ArrowUpRight, Check, Copy, Download, Mail } from 'lucide-react'
import { useState } from 'react'
import { GitHubIcon, LinkedInIcon } from '../components/BrandIcons'
import { NeuralBackdrop } from '../components/NeuralBackdrop'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { profile } from '../data/profile'

export function Contact() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  const channels = [
    { label: 'LinkedIn', handle: 'kishakya-gayathri', href: profile.linkedin, Icon: LinkedInIcon },
    { label: 'GitHub', handle: 'Kishakya', href: profile.github, Icon: GitHubIcon },
  ]

  return (
    <section id="contact" aria-labelledby="contact-title" className="py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading id="contact" title="Contact" />
        <Reveal className="relative overflow-hidden rounded-2xl bg-ink px-6 py-12 text-white sm:px-12 sm:py-16 dark:bg-surface dark:ring-1 dark:ring-line">
          <NeuralBackdrop className="pointer-events-none absolute -top-10 -right-48 w-[560px] opacity-20" />
          <div className="relative max-w-2xl">
            <h3 className="font-display text-3xl font-semibold text-white sm:text-[2.6rem] sm:leading-tight dark:text-ink">
              {profile.contact.heading}
            </h3>
            <p className="mt-5 text-[16px] leading-relaxed text-white/75 dark:text-body">{profile.contact.text}</p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a href={`mailto:${profile.email}`} className="btn bg-accent text-white hover:bg-[#13a386] dark:text-[#06201a]">
                <Mail className="size-4" aria-hidden="true" /> {profile.email}
              </a>
              <button
                type="button"
                onClick={copy}
                className="btn border border-white/25 text-white hover:border-white/60 dark:border-line dark:text-ink"
                aria-live="polite"
              >
                {copied ? <Check className="size-4" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
                {copied ? 'Copied' : 'Copy email'}
              </button>
            </div>
          </div>

          <ul className="relative mt-12 grid gap-3 sm:grid-cols-3">
            {channels.map(({ label, handle, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 rounded-xl border border-white/15 bg-white/5 p-4 transition hover:border-accent hover:bg-white/10 dark:border-line dark:bg-bg/40"
                >
                  <Icon className="size-5 text-white dark:text-ink" />
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold text-white dark:text-ink">{label}</span>
                    <span className="block truncate text-xs text-white/60 dark:text-muted">{handle}</span>
                  </span>
                  <ArrowUpRight className="size-4 text-white/50 transition group-hover:text-accent" aria-hidden="true" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
            <li>
              <a
                href={profile.cv}
                download={profile.cvFileName}
                className="group flex items-center gap-3 rounded-xl border border-white/15 bg-white/5 p-4 transition hover:border-accent hover:bg-white/10 dark:border-line dark:bg-bg/40"
              >
                <Download className="size-5 text-white dark:text-ink" aria-hidden="true" />
                <span className="flex-1">
                  <span className="block text-sm font-semibold text-white dark:text-ink">Curriculum vitae</span>
                  <span className="block text-xs text-white/60 dark:text-muted">PDF download</span>
                </span>
              </a>
            </li>
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
