// Personal details shown across the site. Update here only.

export const profile = {
  name: 'Kishakya Gayathri',
  firstName: 'Kishakya',
  title: 'AI Undergraduate · Aspiring AI/ML Engineer',
  location: 'Colombo, Sri Lanka',
  email: 'mg.kishakya@gmail.com',
  github: 'https://github.com/Kishakya',
  linkedin: 'https://www.linkedin.com/in/kishakya-gayathri-7b137339a/',
  cv: '/cv/Kishakya_Gayathri_CV.pdf',
  cvFileName: 'Kishakya_Gayathri_CV.pdf',
  photo: {
    webp: '/images/kishakya-portrait-960.webp',
    webpSmall: '/images/kishakya-portrait-480.webp',
    jpg: '/images/kishakya-portrait-960.jpg',
    alt: 'Portrait of Kishakya Gayathri',
  },

  hero: {
    eyebrow: 'AI Undergraduate · SLIIT',
    // Cycled by the typing animation in the hero. Keep every line factual.
    roles: ['AI undergraduate at SLIIT', 'Aspiring AI/ML engineer', 'Machine-learning builder', 'NASA Space Apps 2026 team lead'],
    // The headline is split so the middle part can be highlighted.
    headline: ['Building', 'careful, explainable', 'machine learning — from data to decisions.'],
    intro:
      "I'm Kishakya, a third-year Artificial Intelligence undergraduate at SLIIT. I work across machine learning, computer vision and intelligent agents, and I'm currently exploring LLMs and Agentic AI.",
  },

  quickFacts: [
    { value: '3.86', label: 'Cumulative GPA' },
    { value: '3×', label: "Dean's List" },
    { value: 'Team Lead', label: 'NASA Space Apps 2026' },
  ],

  about: [
    "I'm a third-year undergraduate at the Sri Lanka Institute of Information Technology, specialising in Artificial Intelligence. I came to computing from the Biological Science stream at A-Levels, and many of my projects still sit close to the natural world — rice-grain classification, plant-disease detection, crop advisory and climate-aware farm planning.",
    'I learn best by building. Across university modules, a machine-learning internship and team projects, I have worked through the full workflow: exploring data, engineering features, comparing models honestly, and wrapping them in something people can use — a Streamlit app, a REST API or a full application.',
    "Right now I lead the machine-learning track of a maritime anomaly-detection research project, and I'm learning LLM foundations and Agentic AI, including building AI agents with Microsoft Foundry. My goal is to become an AI/ML engineer who builds systems that are reliable, explainable and genuinely useful.",
  ],

  focus: [
    { title: 'Machine Learning', text: 'Classification, regression, clustering, feature engineering and careful evaluation.' },
    { title: 'Computer Vision', text: 'CNNs and transfer learning for image classification.' },
    { title: 'Intelligent Agents', text: 'Search algorithms, rule-based reasoning and multi-agent workflows.' },
    { title: 'LLMs & Agentic AI', text: 'Currently learning — LLM foundations and agent development.', learning: true },
  ],

  contact: {
    heading: "Let's build something useful together.",
    text: "I'm looking for AI/ML internship opportunities and I'm always happy to talk about machine learning, research projects or collaboration. The quickest way to reach me is email or LinkedIn.",
  },
} as const
