/*
  Skills. "used" = applied in real projects; "projects" lists slugs (from projects.ts)
  shown as evidence when a visitor selects the skill.
  Learning / interests are kept separate on purpose — never move them into "used"
  until there is a project to point to.
*/

export interface Skill {
  name: string
  projects?: string[]
}

export interface SkillGroup {
  title: string
  skills: Skill[]
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Programming Languages',
    skills: [
      { name: 'Python', projects: ['aegismar', 'grainwise', 'leaf-guard', 'fieldverse', 'sms-spam', 'pacman-search'] },
      { name: 'Java' },
      { name: 'JavaScript', projects: ['travelgenie', 'cleanlanka', 'student-event-hub'] },
      { name: 'TypeScript', projects: ['agrilink'] },
      { name: 'C#', projects: ['agrilink'] },
      { name: 'Dart', projects: ['agrilink'] },
      { name: 'SQL', projects: ['agrilink', 'travelgenie'] },
      { name: 'HTML & CSS' },
    ],
  },
  {
    title: 'Machine Learning & AI',
    skills: [
      { name: 'scikit-learn', projects: ['grainwise', 'sms-spam', 'movie-recommendation', 'customer-segmentation'] },
      { name: 'TensorFlow / Keras', projects: ['leaf-guard'] },
      { name: 'CNNs & transfer learning', projects: ['leaf-guard'] },
      { name: 'Classification & regression', projects: ['grainwise', 'sms-spam', 'salary-prediction', 'house-price'] },
      { name: 'Clustering (K-Means)', projects: ['customer-segmentation'] },
      { name: 'NLP · TF-IDF', projects: ['sms-spam', 'movie-recommendation'] },
      { name: 'Feature engineering', projects: ['grainwise', 'aegismar'] },
      { name: 'Model evaluation', projects: ['grainwise', 'aegismar', 'sms-spam'] },
      { name: 'Anomaly detection', projects: ['aegismar'] },
      { name: 'Graph search (BFS, DFS)', projects: ['pacman-search'] },
      { name: 'Rule-based reasoning', projects: ['agrilink'] },
    ],
  },
  {
    title: 'Frameworks & Libraries',
    skills: [
      { name: 'Pandas', projects: ['grainwise', 'sms-spam', 'movie-recommendation'] },
      { name: 'NumPy', projects: ['grainwise', 'aegismar'] },
      { name: 'Matplotlib' },
      { name: 'Streamlit', projects: ['leaf-guard'] },
      { name: 'Flask', projects: ['movie-recommendation'] },
      { name: 'React', projects: ['agrilink', 'travelgenie', 'cleanlanka'] },
      { name: 'React Native', projects: ['travelgenie'] },
      { name: 'Flutter', projects: ['agrilink'] },
      { name: 'Node.js & Express', projects: ['travelgenie', 'cleanlanka'] },
      { name: 'ASP.NET Core', projects: ['agrilink'] },
    ],
  },
  {
    title: 'Databases & Backend',
    skills: [
      { name: 'PostgreSQL', projects: ['agrilink', 'travelgenie'] },
      { name: 'MongoDB', projects: ['travelgenie', 'cleanlanka'] },
      { name: 'MySQL' },
      { name: 'REST APIs', projects: ['agrilink', 'travelgenie', 'cleanlanka', 'movie-recommendation'] },
      { name: 'JWT & auth flows', projects: ['travelgenie', 'agrilink'] },
    ],
  },
  {
    title: 'Tools & Platforms',
    skills: [
      { name: 'Git & GitHub' },
      { name: 'Jupyter Notebook', projects: ['grainwise', 'leaf-guard'] },
      { name: 'GitHub Actions' },
      { name: 'Swagger' },
      { name: 'Cisco Packet Tracer' },
    ],
  },
]

export const learning = ['LLM foundations', 'Agentic AI', 'AI agents with Microsoft Foundry', 'Multi-agent orchestration']

export const interests = ['Deep learning', 'Neural networks', 'Computer vision', 'Large language models', 'Practical AI/ML systems']
