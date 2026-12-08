// Central editable Contact & Social Connections configuration.
// Replace the clearly marked placeholders below with your real email and profile URLs,
// then set `isPlaceholder: false` once updated.

export const CONTACT_CONFIG = {
  email: 'REPLACE_WITH_YOUR_EMAIL@example.com',
  emailIsPlaceholder: true,
  defaultSubject: "Let's Build Together — Portfolio Inquiry",
  locationLabel: 'CHITKARA UNIVERSITY • INDIA',
  statusLabel: 'OPEN FOR INTERNSHIPS, HACKATHONS & COLLABS',
  collaborationHeading: 'READY TO TEAM UP ON THE NEXT BIG BUILD?',
  collaborationMessage:
    "Whether you're building an AI & ML product, shipping a full-stack web application, assembling a hackathon squad, or hiring for software & data internships — open a transmission through the portal and let's create something impactful together.",
};

export const SOCIAL_LINKS = [
  {
    id: 'github',
    code: 'RELAY 01',
    label: 'GITHUB',
    handle: 'REPLACE_WITH_GITHUB_HANDLE',
    href: 'https://github.com/REPLACE_WITH_GITHUB_HANDLE',
    isPlaceholder: true,
    accent: 'green',
    color: '#39ff14',
    description: 'Browse repositories, AI/ML experiments, and full-stack builds.',
  },
  {
    id: 'linkedin',
    code: 'RELAY 02',
    label: 'LINKEDIN',
    handle: 'REPLACE_WITH_LINKEDIN_HANDLE',
    href: 'https://www.linkedin.com/in/REPLACE_WITH_LINKEDIN_HANDLE',
    isPlaceholder: true,
    accent: 'purple',
    color: '#9d4edd',
    description: 'Connect for internships, mentorship, and engineering opportunities.',
  },
  {
    id: 'email',
    code: 'RELAY 03',
    label: 'EMAIL',
    handle: CONTACT_CONFIG.email,
    href: `mailto:${CONTACT_CONFIG.email}?subject=${encodeURIComponent(CONTACT_CONFIG.defaultSubject)}`,
    isPlaceholder: CONTACT_CONFIG.emailIsPlaceholder,
    accent: 'pink',
    color: '#ff2a85',
    description: 'Launch a direct message transmission straight to my inbox.',
  },
];
