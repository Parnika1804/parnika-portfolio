// Editable Level 04 dataset — update or append items here without touching UI components.

export const EDUCATION = {
  degree: 'B.E. Computer Science Engineering (AI & ML)',
  institution: 'Chitkara University',
  year: '3rd Year',
  // Optional date range — keep null until you want to display specific years
  period: null,
};

export const ACHIEVEMENTS = [
  {
    id: 'codex-sahara',
    badgeCode: 'BADGE 01',
    title: 'CodeX 2.0 — Top 100',
    subtitle: 'SAHARA Emergency SOS App',
    description: 'SAHARA Emergency SOS App — Top 100 out of 700+ teams at CodeX 2.0.',
    rankLabel: 'TOP 100 / 700+ TEAMS',
    accent: 'pink',
    color: '#ff2a85',
    trophyType: 'trophy-cup',
    position: [-2.35, 0.25, -0.25],
    compactPosition: [-1.25, 0.72, -0.5],
  },
  {
    id: 'ti-wise',
    badgeCode: 'BADGE 02',
    title: 'TI WISE Data Intern',
    subtitle: 'Texas Instruments Opportunity',
    description: 'Texas Instruments WISE Data Intern opportunity.',
    rankLabel: 'INDUSTRY OPPORTUNITY',
    accent: 'green',
    color: '#39ff14',
    trophyType: 'prism-medal',
    position: [0, 0.52, 0.12],
    compactPosition: [0, -0.45, -0.35],
  },
  {
    id: 'gcloud-moneyverse',
    badgeCode: 'BADGE 03',
    title: 'Google Cloud Hack Sprint',
    subtitle: 'Digital Campus • MoneyVerse',
    description: 'Digital Campus Google Cloud Hack Sprint — MoneyVerse project.',
    rankLabel: 'CLOUD HACK SPRINT',
    accent: 'purple',
    color: '#9d4edd',
    trophyType: 'hex-crest',
    position: [2.35, 0.25, -0.25],
    compactPosition: [1.25, 0.72, -0.5],
  },
];

export const EXPERIENCE_TIMELINE = [
  {
    id: 'edu-chitkara',
    nodeCode: 'NODE 01',
    category: 'education',
    typeLabel: 'EDUCATION',
    title: 'B.E. Computer Science Engineering (AI & ML)',
    organization: 'Chitkara University',
    stageTag: '3RD YEAR',
    // Set a date string anytime (e.g. '2024 – Present'); kept null intentionally
    date: null,
    accent: 'purple',
    summary:
      'Pursuing a Bachelor of Engineering in Computer Science Engineering specializing in Artificial Intelligence & Machine Learning at Chitkara University.',
    highlights: [
      'Core Computer Science Engineering curriculum & AI/ML specialization',
      'Hands-on projects across AI/ML, full-stack web engineering, and DSA',
    ],
    linkedAchievementId: null,
  },
  {
    id: 'exp-ti-wise',
    nodeCode: 'NODE 02',
    category: 'internship',
    typeLabel: 'INTERNSHIP OPPORTUNITY',
    title: 'Texas Instruments WISE Data Intern Opportunity',
    organization: 'Texas Instruments',
    stageTag: 'WISE DATA INTERN',
    date: null,
    accent: 'green',
    summary:
      'Recognized with the Texas Instruments WISE Data Intern opportunity in the technical and data engineering domain.',
    highlights: [
      'Texas Instruments WISE program technical opportunity',
      'Aligned with data-centric engineering and AI/ML analytical foundations',
    ],
    linkedAchievementId: 'ti-wise',
  },
  {
    id: 'hack-codex',
    nodeCode: 'NODE 03',
    category: 'hackathon',
    typeLabel: 'HACKATHON',
    title: 'CodeX 2.0 — SAHARA Emergency SOS App',
    organization: 'CodeX 2.0',
    stageTag: 'TOP 100 / 700+ TEAMS',
    date: null,
    accent: 'pink',
    summary:
      'Built SAHARA, an emergency SOS platform with Firebase, GPS tracking, volunteer coordination, and real-time communication — placing Top 100 out of 700+ teams.',
    highlights: [
      'Ranked Top 100 out of 700+ competing teams at CodeX 2.0',
      'Engineered real-time SOS workflows and live location tracking',
    ],
    linkedAchievementId: 'codex-sahara',
  },
  {
    id: 'hack-gcloud',
    nodeCode: 'NODE 04',
    category: 'hackathon',
    typeLabel: 'HACK SPRINT',
    title: 'Digital Campus Google Cloud Hack Sprint — MoneyVerse',
    organization: 'Google Cloud Digital Campus',
    stageTag: 'MONEYVERSE PROJECT',
    date: null,
    accent: 'purple',
    summary:
      'Participated in the Digital Campus Google Cloud Hack Sprint with MoneyVerse, a financial literacy platform featuring simulations, learning modules, and a Groq-powered AI Mentor.',
    highlights: [
      'Showcased the MoneyVerse interactive financial literacy platform',
      'Combined simulation modules with AI-guided mentorship',
    ],
    linkedAchievementId: 'gcloud-moneyverse',
  },
];

export const TIMELINE_FILTERS = [
  { id: 'all', label: 'ALL NODES' },
  { id: 'education', label: 'EDUCATION' },
  { id: 'internship', label: 'INTERNSHIP' },
  { id: 'hackathon', label: 'HACKATHONS' },
];
