export interface ExperienceItem {
  role: string
  org: string
  period: string
  kind: 'Internship' | 'Leadership' | 'Community'
  points: string[]
  link?: { label: string; url: string }
}

export const experience: ExperienceItem[] = [
  {
    role: 'AI/ML Engineer Intern — Machine Learning',
    org: 'SYNTECXHUB',
    period: 'Jun 2026 – Jul 2026',
    kind: 'Internship',
    points: [
      'Completed a one-month machine-learning internship and delivered five documented projects: SMS spam detection, house-price prediction, salary prediction, customer segmentation and a movie recommender.',
      'Applied supervised learning, regression and classification, NLP with TF-IDF, K-Means clustering, feature engineering, model evaluation and model serialisation.',
      'Built a Flask REST API to serve movie recommendations and packaged trained models and preprocessing components for reuse.',
    ],
  },
  {
    role: 'Team Leader — R.A.S.K Mavericks',
    org: 'IEEE Innovation Nation Sri Lanka 2026 (zonal round)',
    period: '2026',
    kind: 'Leadership',
    points: [
      'Led the team’s proposal for a computer-vision-based exercise-analysis concept, responsible for project management and system integration.',
    ],
  },
  {
    role: 'Member',
    org: 'SLIIT Women in FOSS Community',
    period: 'Present',
    kind: 'Community',
    points: ['Part of SLIIT’s community supporting women in free and open-source software.'],
  },
  {
    role: 'Treasurer · English Literary Association  /  Secretary · Leo Club',
    org: 'Devi Balika Vidyalaya, Colombo 08',
    period: '2016 – 2021',
    kind: 'Leadership',
    points: ['Secretary of the Leo Club (2016 – 2017) and Treasurer of the English Literary Association (2020 – 2021).'],
  },
]
