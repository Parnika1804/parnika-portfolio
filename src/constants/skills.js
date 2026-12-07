export const SKILL_CATEGORIES = [
  {
    id: 'programming',
    code: 'CLUSTER 01',
    label: 'PROGRAMMING',
    accent: 'pink',
    color: '#ff2a85',
    hubPosition: [-2.45, 1.1, -0.35],
    compactHubPosition: [-1.25, 1.3, -0.6],
    skills: [
      {
        id: 'java',
        name: 'Java',
        description:
          'Object-oriented architecture, strong typing, and structured data-structure problem solving.',
        offset: [-0.85, 0.42, 0.25],
      },
      {
        id: 'python',
        name: 'Python',
        description:
          'Primary language for AI/ML experimentation, data pipelines, automation, and rapid prototyping.',
        offset: [0.05, 0.68, 0.4],
      },
      {
        id: 'javascript',
        name: 'JavaScript',
        description:
          'Dynamic interactive web engineering across modern frontend interfaces and backend runtimes.',
        offset: [0.78, -0.25, 0.22],
      },
    ],
  },
  {
    id: 'ai-ml',
    code: 'CLUSTER 02',
    label: 'AI / ML',
    accent: 'green',
    color: '#39ff14',
    hubPosition: [2.45, 1.1, -0.35],
    compactHubPosition: [1.25, 1.3, -0.6],
    skills: [
      {
        id: 'machine-learning',
        name: 'Machine Learning',
        description:
          'Supervised & unsupervised modeling, feature engineering, and performance evaluation workflows.',
        offset: [-0.72, 0.56, 0.3],
      },
      {
        id: 'deep-learning',
        name: 'Deep Learning',
        description:
          'Multi-layer neural network architectures for pattern recognition and intelligent inference.',
        offset: [0.68, 0.52, 0.24],
      },
      {
        id: 'pytorch',
        name: 'PyTorch',
        description:
          'Tensor computation, custom training loops, and modular neural network experimentation.',
        offset: [-0.55, -0.45, 0.36],
      },
      {
        id: 'generative-ai',
        name: 'Generative AI',
        description:
          'LLM-driven systems, prompt engineering, and building creative AI-powered software experiences.',
        offset: [0.72, -0.42, 0.28],
      },
    ],
  },
  {
    id: 'web-dev',
    code: 'CLUSTER 03',
    label: 'WEB DEVELOPMENT',
    accent: 'purple',
    color: '#9d4edd',
    hubPosition: [-2.25, -1.12, -0.2],
    compactHubPosition: [-1.2, -1.15, -0.5],
    skills: [
      {
        id: 'react',
        name: 'React',
        description:
          'Reusable component systems, responsive state flows, and high-craft interactive UIs.',
        offset: [-0.88, 0.42, 0.28],
      },
      {
        id: 'nodejs',
        name: 'Node.js',
        description:
          'Event-driven JavaScript runtime for fast backend services, APIs, and build tooling.',
        offset: [0.05, 0.56, 0.38],
      },
      {
        id: 'express',
        name: 'Express',
        description:
          'Clean RESTful routing, middleware pipelines, and lightweight backend server architecture.',
        offset: [0.92, 0.25, 0.2],
      },
      {
        id: 'firebase',
        name: 'Firebase',
        description:
          'Real-time cloud databases, authentication, and serverless deployment for modern apps.',
        offset: [-0.52, -0.52, 0.34],
      },
      {
        id: 'threejs',
        name: 'Three.js',
        description:
          'Real-time 3D WebGL worlds, procedural lighting, shaders, and immersive spatial interactions.',
        offset: [0.58, -0.48, 0.32],
      },
    ],
  },
  {
    id: 'tools',
    code: 'CLUSTER 04',
    label: 'TOOLS',
    accent: 'green',
    color: '#39ff14',
    hubPosition: [2.35, -1.12, -0.2],
    compactHubPosition: [1.2, -1.15, -0.5],
    skills: [
      {
        id: 'git-github',
        name: 'Git & GitHub',
        description:
          'Clean branching workflows, version control discipline, and collaborative code shipping.',
        offset: [-0.72, 0.46, 0.3],
      },
      {
        id: 'vs-code',
        name: 'VS Code',
        description:
          'Daily command center tuned with linters, extensions, and fast debugging workflows.',
        offset: [0.68, 0.42, 0.25],
      },
      {
        id: 'antigravity',
        name: 'Antigravity',
        description:
          'Agentic AI development environment for rapid prototyping, iteration, and engineering velocity.',
        offset: [-0.62, -0.48, 0.34],
      },
      {
        id: 'google-cloud',
        name: 'Google Cloud',
        description:
          'Cloud compute, scalable deployment services, and AI infrastructure for real-world apps.',
        offset: [0.68, -0.46, 0.26],
      },
    ],
  },
];

export const CATEGORY_CONNECTIONS = [
  ['programming', 'ai-ml'],
  ['ai-ml', 'tools'],
  ['tools', 'web-dev'],
  ['web-dev', 'programming'],
  ['programming', 'tools'],
  ['ai-ml', 'web-dev'],
];

export const ALL_SKILLS = SKILL_CATEGORIES.flatMap((category) =>
  category.skills.map((skill) => ({
    ...skill,
    categoryId: category.id,
    categoryLabel: category.label,
    categoryCode: category.code,
    accent: category.accent,
    color: category.color,
  }))
);
