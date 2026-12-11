export type LinkKind = 'github' | 'live' | 'doc'

export interface ExternalLink {
  label: string
  url: string
  kind: LinkKind
}

/** Visual motif used for the project cover until real screenshots are added. */
export type CoverMotif = 'trajectory' | 'scatter' | 'network' | 'orbit' | 'leaf' | 'route' | 'grid'

export interface ProjectImage {
  /** Path under /public, e.g. "/images/projects/grainwise-1.webp" */
  src: string
  alt: string
}

export interface CaseStudy {
  overview: string
  problem: string
  solution: string
  approach: string[]
  /** What Kishakya personally did. Keep separate from team work. */
  contributions: { heading?: string; items: string[] }[]
  /** Optional note clarifying what teammates built. */
  teamNote?: string
  /** Only verified, reported results. Leave empty if none. */
  results: string[]
  resultsNote?: string
}

export interface Project {
  slug: string
  title: string
  tagline: string
  /** 1–2 sentence description for cards. */
  summary: string
  /** e.g. "Group project · Team of 4" */
  type: string
  context?: string
  status: 'Completed' | 'Ongoing'
  year: string
  /** One-line description of Kishakya's role. */
  role: string
  tech: string[]
  links: ExternalLink[]
  featured: boolean
  motif: CoverMotif
  /** Optional project colour used for hover glows (its own visual identity). */
  accent?: string
  images?: ProjectImage[]
  caseStudy?: CaseStudy
}
