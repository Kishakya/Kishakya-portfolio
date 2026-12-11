import type { Project } from './types'

/*
  All project content lives here.
  - Order in this array = order on the site.
  - featured: true  → large alternating row + its own case-study page (/projects/<slug>)
  - featured: false → compact card in "More projects"
  - To add screenshots: put files in /public/images/projects/ and add
      images: [{ src: '/images/projects/grainwise-1.webp', alt: '…' }]
    The first image replaces the illustrated cover automatically.
  Only verified facts and results belong here.
*/

export const projects: Project[] = [
  {
    slug: 'aegismar',
    title: 'AegisMar',
    tagline: 'Explainable vessel-behaviour anomaly detection from maritime AIS data',
    summary:
      'An undergraduate research platform for maritime traffic analytics. I lead the machine-learning track, turning raw vessel trajectories into explainable anomaly signals.',
    type: 'Research project · Two-track team',
    status: 'Ongoing',
    year: '2026 – present',
    role: 'Track B lead — ML anomaly detection',
    tech: ['Python', 'NumPy', 'Parquet', 'pytest', 'GitHub Actions'],
    links: [{ label: 'GitHub', url: 'https://github.com/NipunaBhanuka18/Project-AegisMar', kind: 'github' }],
    featured: true,
    motif: 'trajectory',
    accent: '#2563a8',
    images: [
      {
        src: '/images/projects/aegismar-map.webp',
        alt: 'AegisMar maritime traffic map showing vessel clusters, designated anchorages and vessel anomalies colour-coded by motion state off Long Beach',
      },
    ],
    caseStudy: {
      overview:
        'AegisMar is a reproducible analytics platform for maritime Automatic Identification System (AIS) data, organised as two research tracks: spatiotemporal clustering (Track A, led by my teammate) and vessel-behaviour anomaly detection (Track B, which I lead).',
      problem:
        'AIS data is huge and messy — missing records, GPS drift and sentinel values are common. Vessels waiting legitimately in holding areas form dense clusters that naive detectors flag as anomalies, while real deviations such as transponder gaps or loitering outside anchorages get lost. And opaque "black-box" anomaly scores are hard for operators to trust.',
      solution:
        'Track B builds trajectory-aware kinematic features and an unsupervised anomaly-detection approach — multi-factor kinematic scoring with Isolation Forest / LOF baselines — designed to give a physical, explainable reason for every alert.',
      approach: [
        'Profile the AIS dataset and review the literature on AIS data quality and maritime anomaly detection.',
        'Specify trajectory features (speed, turn-rate and gap behaviour) before writing code.',
        'Define the evaluation protocol up front, including the eligible evaluation population and a negative control.',
        'Implement feature extraction with automated tests and CI.',
      ],
      contributions: [
        {
          items: [
            'Lead the ML anomaly-detection research track (Track B).',
            'ML-01: dataset profiling script and literature review on AIS data and maritime anomaly detection.',
            'ML-02: trajectory feature specification.',
            'ML-03: evaluation protocol, revised through versions 1.0 – 1.2.',
            'ML-04: trajectory feature extraction and vessel partitioning.',
          ],
        },
      ],
      teamNote:
        'The ingestion pipeline and the clustering / spatial-indexing track (ST-DBSCAN with H3 vs. BallTree) are led by my teammate.',
      results: [],
      resultsNote: 'Work in progress — ML-01 to ML-04 are complete; anomaly-scoring models are the next stage.',
    },
  },
  {
    slug: 'grainwise',
    title: 'GrainWise',
    tagline: 'Rice-variety classification framed as a quality-control decision',
    summary:
      'Can a rice mill verify a supplier’s declared grain variety from cheap shape measurements? I built the shared data pipeline and the Logistic Regression model that the team selected as final.',
    type: 'Academic group project · Team of 4',
    context: 'IT3091 Machine Learning',
    status: 'Completed',
    year: '2026',
    role: 'Data pipeline, EDA, feature engineering & the final model',
    tech: ['Python', 'scikit-learn', 'Pandas', 'NumPy', 'FastAPI', 'React'],
    links: [{ label: 'GitHub', url: 'https://github.com/AmalkiFernando/GrainWise', kind: 'github' }],
    featured: true,
    motif: 'scatter',
    accent: '#c79a3b',
    images: [
      {
        src: '/images/projects/grainwise-classifier.webp',
        alt: 'GrainWise classifier UI: grain measurements on the left, predicted variety Cammeo with probability, threshold and feature contributions on the right',
      },
    ],
    caseStudy: {
      overview:
        'GrainWise classifies Cammeo and Osmancik rice grains from seven image-derived shape measurements, and asks whether a trained model is actually worth deploying for a mill’s quality-control check.',
      problem:
        'Before paying for a lot, a rice mill needs to know whether the declared variety matches the grains. Selling Osmancik as premium Cammeo costs more than the reverse, so plain accuracy is not the right target.',
      solution:
        'We treated classification as a cost-sensitive decision. Every model ran through one shared evaluation harness, and the final standardised Logistic Regression outputs a probability that can be re-thresholded to the mill’s cost ratio without retraining. A small API and web UI make the model usable.',
      approach: [
        'UCI Rice dataset: 3,810 grains, 7 morphological features plus 3 engineered ratios (aspect ratio, roundness, solidity).',
        'Stratified 80/20 split; repeated stratified cross-validation (10 splits × 3 repeats).',
        'Cost-sensitive threshold analysis, sweeping assumed cost ratios from 1:1 to 20:1.',
        'Every modelling decision recorded in a shared decision log.',
      ],
      contributions: [
        {
          items: [
            'Data loading and dataset fingerprinting.',
            'Exploratory data analysis and feature engineering (ratio features).',
            'Built rice_shared.py — the shared harness every team member’s model notebook used.',
            'Developed the Logistic Regression model, which was selected as the final model.',
            'Contributed to model comparison and cost-sensitive threshold analysis.',
          ],
        },
      ],
      teamNote: 'Each of the four members owned one model; the final choice came from the shared comparison.',
      results: [
        '92.65% test accuracy and 0.978 ROC-AUC at the default threshold (held-out test set).',
        'Under an assumed 5:1 cost ratio, threshold tuning cut expected cost from 184 to 116 (−37%) without retraining.',
        'Honest finding: no tuned model beat a single grain-length threshold on accuracy at a statistically detectable level — the model was recommended for its tunable probabilities.',
      ],
    },
  },
  {
    slug: 'agrilink',
    title: 'AgriLink Sri Lanka',
    tagline: 'An agentic AI advisory platform for farmers, officers and buyers',
    summary:
      'A web and Android platform where farmers report crop problems and receive AI-drafted advice reviewed by an agricultural officer. I built the crop-issue and advisory component, including the Crop Analysis agent.',
    type: 'Group project · Web + Android',
    status: 'Completed',
    year: '2026',
    role: 'Crop Issue & AI Advisory, Crop Analysis agent, Flutter farmer workflows',
    tech: ['C#', 'ASP.NET Core 8', 'EF Core', 'PostgreSQL', 'Python', 'PyTorch', 'ONNX', 'React', 'TypeScript', 'Flutter', 'Dart'],
    links: [
      { label: 'Web + API', url: 'https://github.com/Razni-Ahamed/AgriLink_SriLanka', kind: 'github' },
      { label: 'Mobile app', url: 'https://github.com/Razni-Ahamed/AgriLink_Mobile', kind: 'github' },
      { label: 'Live site', url: 'https://green-glacier-04e1ebf00.1.azurestaticapps.net', kind: 'live' },
    ],
    featured: true,
    motif: 'network',
    accent: '#0f8b72',
    images: [
      {
        src: '/images/projects/agrilink-home.webp',
        alt: 'AgriLink home page: "From the field to the market, all in one place" with photos of Sri Lankan farmers and harvests',
      },
    ],
    caseStudy: {
      overview:
        'AgriLink connects Sri Lankan farmers, agricultural officers and buyers. Farmers keep farm and crop records, report crop problems with photos, receive officer-reviewed advice and sell their harvest. It is available in English, Sinhala and Tamil.',
      problem:
        'Farmers need fast, trustworthy help when crops show problems, but expert officers have limited time. Advice generated automatically has to be checked before it reaches a farmer.',
      solution:
        'A multi-agent advisory workflow combines image classification, crop-symptom analysis, weather data and LLM-assisted planning to prepare an advisory draft. An agricultural officer reviews and approves it before the farmer sees it.',
      approach: [
        'ASP.NET Core 8 API with Entity Framework Core and PostgreSQL.',
        'Python image-classification component (PyTorch / ONNX).',
        'React/TypeScript web app and a Flutter Android app on the same API.',
        'Human-in-the-loop: every AI advisory is reviewed by an officer.',
      ],
      contributions: [
        {
          heading: 'Web & backend',
          items: [
            'Crop Issue & AI Advisory domain models, enums and endpoints for issue reporting and advisory review.',
            'Developed the Crop Analysis agent: a rule-based symptom-matching engine that replaced the stub.',
            'Built the crop knowledge base — nutrient, water, fungal / moisture-driven disease and pest rules.',
            'Flags ambiguous, conflicting and recently-fertilised diagnoses; covered by unit tests.',
            'Advisory panel and controls in the web app.',
            'Account security: profile-change approval workflow, re-authenticated Security tab, self-service and admin password reset, and paging for issues, notifications and the audit log.',
          ],
        },
        {
          heading: 'Android (Flutter)',
          items: [
            'Farm, field and crop models, API, providers and screens.',
            'Crop-issue reporting with camera or gallery photos, My Issues and the advisory screens.',
            'Tests for the farm, field, crop, issue and advisory screens.',
          ],
        },
      ],
      teamNote: 'Other modules, including the marketplace and the other advisory agents, were built by teammates.',
      results: [],
    },
  },
  {
    slug: 'fieldverse',
    title: 'FieldVerse',
    tagline: 'One farm. Three futures. Better decisions.',
    summary:
      'Our NASA Space Apps Challenge 2026 project: a farmer-first app for exploring crop-rotation options with NASA climate and satellite data. I led Team Nova5 and worked on the ML components and UI/UX.',
    type: 'Competition · NASA Space Apps Challenge 2026',
    context: 'Challenge: Field Shift — Adapting Farms with NASA Data',
    status: 'Completed',
    year: '2026',
    role: 'Team leader · ML components and UI/UX design',
    tech: ['Python', 'FastAPI', 'React', 'TypeScript', 'Node.js', 'MongoDB', 'NASA POWER', 'MODIS NDVI'],
    links: [
      { label: 'ML repo', url: 'https://github.com/HansanaGayathmika/Nova-05', kind: 'github' },
      { label: 'Web app', url: 'https://github.com/HansanaGayathmika/Field-Verse', kind: 'github' },
    ],
    featured: true,
    motif: 'orbit',
    accent: '#8a6fd1',
    images: [
      {
        src: '/images/projects/fieldverse-home.webp',
        alt: 'FieldVerse landing page: "One Farm. Three Futures. Better Decisions." over an aerial view of farmland',
      },
      {
        src: '/images/projects/fieldverse-rotation-lab.webp',
        alt: 'FieldVerse Rotation Lab comparing the current wetland-rice rotation with two alternative crop rotations, their benefits and risks',
      },
    ],
    caseStudy: {
      overview:
        'FieldVerse was built by Team Nova5 for the 2026 NASA Space Apps Challenge (14–15 November 2026) in response to the challenge “Field Shift: Adapting Farms with NASA Data”.',
      problem:
        'Farmers facing a changing climate need to decide what to plant next, but climate, satellite and soil data are hard to access and interpret.',
      solution:
        'A farmer-first web app that combines NASA climate observations (NASA POWER), MODIS NDVI satellite vegetation imagery, global soil estimates (ISRIC SoilGrids) and the farmer’s own knowledge to compare crop-rotation possibilities.',
      approach: [
        'A Python ML / analysis service, connected to the web app through a defined API contract.',
        'A MERN web application (React, Express, MongoDB) for the farmer-facing experience.',
        'Real data sources: NASA POWER, MODIS NDVI, NASA GIBS imagery and ISRIC SoilGrids.',
      ],
      contributions: [
        {
          items: [
            'Led Team Nova5 through the challenge.',
            'Worked on the machine-learning components of the project.',
            'Designed the UI/UX of the application.',
          ],
        },
      ],
      teamNote: 'The web application engineering was carried out by teammates.',
      results: [],
    },
  },
  {
    slug: 'leaf-guard',
    title: 'Leaf Guard',
    tagline: 'Plant-disease detection with transfer learning',
    summary:
      'A MobileNetV2 CNN fine-tuned to recognise six healthy and diseased leaf classes across bell pepper, potato and tomato, with a Streamlit upload interface.',
    type: 'Academic project · AI/ML module',
    status: 'Completed',
    year: '2026',
    role: 'Image preprocessing and model training',
    tech: ['Python', 'TensorFlow', 'Keras', 'MobileNetV2', 'Streamlit'],
    links: [{ label: 'GitHub', url: 'https://github.com/Kishakya/AI-Powered-Plant-Disease-Detection', kind: 'github' }],
    featured: true,
    motif: 'leaf',
    accent: '#4e9a3a',
    caseStudy: {
      overview:
        'Leaf Guard classifies a photo of a leaf into one of six classes: bell-pepper bacterial spot, potato early blight and tomato early blight, plus a healthy class for each crop.',
      problem: 'Recognising leaf diseases from a photo, using a model small enough to run behind a simple web interface.',
      solution:
        'Transfer learning with MobileNetV2 pretrained on ImageNet, fine-tuned on a subset of the PlantVillage dataset. Resizing and rescaling live inside the model, so the Streamlit app only needs to pass an RGB image.',
      approach: [
        'Subset of PlantVillage covering six classes.',
        'MobileNetV2 backbone, 224 × 224 × 3 input, in-model rescaling to [-1, 1].',
        'Softmax output over six classes.',
        'Streamlit app that loads the trained model and predicts from an uploaded image.',
      ],
      contributions: [
        {
          items: [
            'Image preprocessing pipeline.',
            'Model training and fine-tuning (training notebooks are in the repository).',
          ],
        },
      ],
      results: [],
    },
  },
  {
    slug: 'travelgenie',
    title: 'TravelGenie',
    tagline: 'AI-assisted travel planning on web and mobile',
    summary:
      'A travel-planning platform with personalised recommendations, itineraries and budgeting. I built user account management on the web app and transportation & transit management on the mobile app.',
    type: 'Group project · Team of 6',
    status: 'Completed',
    year: '2026',
    role: 'User accounts (web) · Transport & transit (mobile)',
    tech: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Sequelize', 'Flask', 'React Native', 'MongoDB'],
    links: [
      { label: 'Live demo', url: 'https://travel-genie-da1t.vercel.app', kind: 'live' },
      { label: 'Web', url: 'https://github.com/Kishakya/Travel_Genie', kind: 'github' },
      { label: 'Mobile', url: 'https://github.com/Kishakya/Travel_Genie_App', kind: 'github' },
    ],
    featured: true,
    motif: 'route',
    accent: '#0e7c86',
    images: [
      {
        src: '/images/projects/travelgenie-signin.webp',
        alt: 'TravelGenie sign-in page from the user account module: "Welcome back, Explorer" panel beside the email and password form',
      },
      {
        src: '/images/projects/travelgenie-app-screens.webp',
        alt: 'TravelGenie app screens: trip budget planner, hotel selection, AI daily budget plan, saved trips and trip map',
      },
    ],
    caseStudy: {
      overview:
        'TravelGenie delivers personalised destination recommendations, trip itineraries, hotel suggestions, expense management and budget analysis using content-based filtering and rule-based decision logic. The team built a web platform and a separate mobile app.',
      problem: 'Planning a trip means juggling destinations, transport, accommodation and budget across many different sources.',
      solution:
        'One platform where each team member owned a module — accounts, destinations, itineraries, hotels, expenses, reviews and transport — sharing a common backend.',
      approach: [
        'Web: React frontend, Node.js / Express API, PostgreSQL with Sequelize, Flask for recommendation logic.',
        'Mobile: React Native app with a Node.js / Express / MongoDB REST backend.',
      ],
      contributions: [
        {
          heading: 'Web app — User Account Management',
          items: [
            'Full account create / read / update / delete.',
            'Email OTP verification on sign-up and JWT-secured sessions.',
            'Password reset via an emailed verification code.',
            'Travel preferences — interests and travel style — plus per-field validation.',
          ],
        },
        {
          heading: 'Mobile app — Transportation & Transit Management',
          items: [
            'Public schedule discovery for buses, trains, domestic flights and ferries.',
            'Filtering by route, mode of transport and provider.',
            'Route popularity ranking from weighted demand scores.',
            'Admin dashboard for fleet and schedule management.',
          ],
        },
      ],
      teamNote: 'Destinations, itineraries, hotels, expenses and reviews were built by the other five team members.',
      results: [],
    },
  },

  // ---------------- More projects (compact cards) ----------------
  {
    slug: 'pacman-search',
    title: 'Pac-Man Search Agents',
    tagline: 'Graph search in the UC Berkeley CS188 framework',
    summary: 'Implemented Depth-First and Breadth-First graph search for an autonomous Pac-Man agent, with frontier structures, explored sets and path reconstruction.',
    type: 'Group project · SE3062 Intelligent Systems',
    status: 'Completed',
    year: '2026',
    role: 'DFS and BFS (Q1–Q2)',
    tech: ['Python', 'DFS', 'BFS', 'Graph search'],
    links: [{ label: 'GitHub', url: 'https://github.com/Razni-Ahamed/pacman-search-group-04', kind: 'github' }],
    featured: false,
    motif: 'grid',
  },
  {
    slug: 'sms-spam',
    title: 'SMS Spam Detection',
    tagline: 'NLP text classification',
    summary: 'Compared Naive Bayes (CountVectorizer and TF-IDF) with TF-IDF Logistic Regression on 5,572 SMS messages. Selected model: 97.94% accuracy, 0.9209 F1.',
    type: 'Internship project · SYNTECXHUB',
    status: 'Completed',
    year: '2026',
    role: 'Individual',
    tech: ['Python', 'scikit-learn', 'Pandas', 'TF-IDF'],
    links: [{ label: 'GitHub', url: 'https://github.com/Kishakya/Syntecxhub_Spam_-Detection', kind: 'github' }],
    featured: false,
    motif: 'grid',
  },
  {
    slug: 'movie-recommendation',
    title: 'Movie Recommendation System',
    tagline: 'Content-based filtering',
    summary: 'Recommender using genre, keyword, cast and director features with TF-IDF and cosine similarity on TMDB 5000, served through a Flask REST API.',
    type: 'Internship project · SYNTECXHUB',
    status: 'Completed',
    year: '2026',
    role: 'Individual',
    tech: ['Python', 'Pandas', 'scikit-learn', 'Flask'],
    links: [{ label: 'GitHub', url: 'https://github.com/Kishakya/Syntecxhub_Movie_Recommendation', kind: 'github' }],
    featured: false,
    motif: 'grid',
  },
  {
    slug: 'salary-prediction',
    title: 'Salary Prediction',
    tagline: 'Regression',
    summary: 'Regression model for salary prediction with feature engineering and model serialisation. Reported R² = 0.8991.',
    type: 'Internship project · SYNTECXHUB',
    status: 'Completed',
    year: '2026',
    role: 'Individual',
    tech: ['Python', 'scikit-learn', 'Pandas'],
    links: [{ label: 'GitHub', url: 'https://github.com/Kishakya/Syntecxhub_Salary_Predict', kind: 'github' }],
    featured: false,
    motif: 'grid',
  },
  {
    slug: 'house-price',
    title: 'House Price Prediction',
    tagline: 'Regression',
    summary: 'Supervised regression for house prices with feature engineering and evaluation. Reported R² = 0.6681.',
    type: 'Internship project · SYNTECXHUB',
    status: 'Completed',
    year: '2026',
    role: 'Individual',
    tech: ['Python', 'scikit-learn', 'Pandas'],
    links: [{ label: 'GitHub', url: 'https://github.com/Kishakya/Syntecxhub_House_Pricing_Predict', kind: 'github' }],
    featured: false,
    motif: 'grid',
  },
  {
    slug: 'customer-segmentation',
    title: 'Customer Segmentation',
    tagline: 'Unsupervised clustering',
    summary: 'Customer segmentation using K-Means clustering.',
    type: 'Internship project · SYNTECXHUB',
    status: 'Completed',
    year: '2026',
    role: 'Individual',
    tech: ['Python', 'scikit-learn', 'K-Means'],
    links: [{ label: 'GitHub', url: 'https://github.com/Kishakya/Syntecxhub_Customer_Segmentation', kind: 'github' }],
    featured: false,
    motif: 'grid',
  },
  {
    slug: 'cleanlanka',
    title: 'CleanLK',
    tagline: 'Citizen waste-reporting platform',
    summary: 'A platform for residents to report uncollected waste to councils. I built report submission: a validated POST /api/reports endpoint and the report form with Cloudinary photo upload.',
    type: 'Group project',
    status: 'Completed',
    year: '2026',
    role: 'Report submission (API + form)',
    tech: ['React', 'Vite', 'Node.js', 'Express', 'MongoDB', 'Cloudinary'],
    links: [{ label: 'GitHub', url: 'https://github.com/Razni-Ahamed/CleanLanka', kind: 'github' }],
    featured: false,
    motif: 'grid',
  },
  {
    slug: 'student-event-hub',
    title: 'Student Event & Club Hub',
    tagline: 'Campus events platform',
    summary: 'A hub for student clubs and events. I built the event and workshop feed component.',
    type: 'Academic project',
    status: 'Completed',
    year: '2026',
    role: 'Event & workshop feed',
    tech: ['JavaScript', 'C#', 'CSS'],
    links: [{ label: 'GitHub', url: 'https://github.com/Kishakya/Student-Event-Club-Hub', kind: 'github' }],
    featured: false,
    motif: 'grid',
  },
]

export const featuredProjects = projects.filter((p) => p.featured)
export const moreProjects = projects.filter((p) => !p.featured)
export const getProject = (slug: string) => projects.find((p) => p.slug === slug)
