/*
  Certifications — dates are taken from the certificates themselves.
  `verify` is a public verification URL; `code` is shown when only a code exists.
  Leave `date` empty if unknown rather than guessing.
*/

export interface Certification {
  name: string
  issuer: string
  date: string
  verify?: string
  code?: string
}

export interface CertGroup {
  title: string
  items: Certification[]
}

export const certGroups: CertGroup[] = [
  {
    title: 'AI & Machine Learning',
    items: [
      { name: 'Neural Networks and Deep Learning', issuer: 'DeepLearning.AI · Coursera', date: 'Jun 2026', verify: 'https://coursera.org/verify/SWQ1QJKTYCEM' },
      { name: 'Data Science Orientation', issuer: 'IBM · Coursera', date: 'Jun 2026', verify: 'https://www.credly.com/badges/7741d939-d794-4298-8f1b-504c4de8ef35' },
      { name: 'Supervised Machine Learning: Regression and Classification', issuer: 'DeepLearning.AI & Stanford University · Coursera', date: 'Feb 2026', verify: 'https://coursera.org/verify/DMGQRXODVC0A' },
      { name: 'AI/ML Engineer — Stage 3', issuer: 'SLIIT Centre for Open & Distance Education', date: 'Sep 2026', code: 's3nx8v7xd5' },
      { name: 'AI/ML Engineer — Stage 2', issuer: 'SLIIT Centre for Open & Distance Education', date: 'Jan 2026', code: 'yrrtvrjkyl' },
      { name: 'AI/ML Engineer — Stage 1', issuer: 'SLIIT Centre for Open & Distance Education', date: 'Dec 2025', code: 'vl3ehutypb' },
    ],
  },
  {
    title: 'Web Development',
    items: [
      { name: 'Server-side Web Programming', issuer: 'University of Moratuwa · Open Learning', date: '', verify: 'https://open.uom.lk/verify', code: 'CLI1cqjg24' },
      { name: 'Web Design for Beginners', issuer: 'University of Moratuwa · Open Learning', date: '', verify: 'https://open.uom.lk/verify', code: 'FBVCg3dFHN' },
      { name: 'Python for Beginners', issuer: 'University of Moratuwa · Open Learning', date: 'Dec 2025', verify: 'https://open.uom.lk/verify', code: '866lu3pbXX' },
    ],
  },
  {
    title: 'Workshops',
    items: [{ name: 'Introduction to DevOps Workshop', issuer: 'MS Club of SLIIT × Sysco LABS', date: 'Oct 2026' }],
  },
]
