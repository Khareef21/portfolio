export type ProjectKind = 'Product' | 'Concept';

export interface ProjectItem {
  index: string;
  id: string;
  title: string;
  kind: ProjectKind;
  homeSubtitle: string;
  archiveSubtitle: string;
  imageUrl: string;
  imageAlt: string;
  homeSummary: string;
  archiveSummary: string;
  detailBoxLabel: 'Problem' | 'Contribution';
  detailBoxText: string;
  homeStack: string[];
  archiveStack: string[];
  liveUrl?: string;
}

export type LabStatus = 'Open' | 'Closed' | 'Draft';

export interface LabOpportunity {
  id: string;
  opportunity: string;
  category: string;
  status: LabStatus;
  deadline: string;
}

export interface PrincipleItem {
  index: string;
  title: string;
  description: string;
}

export interface SkillGroup {
  code: string;
  badge: string;
  badgeVariant: 'primary' | 'secondary';
  description: string;
  items: string[];
  mutedItems?: boolean;
}

export const PORTFOLIO_IMAGES = {
  heroCutout:
    'https://lh3.googleusercontent.com/aida/ALJJyrBZI3NLPGXtOpEhQN4vU0-p2umJam5R7bj5b4bv49y8Pxd9kKpz2vBXxPoi2xeiRu3WMwqg94zO-Y_UuAdGGrH88-NIWAS37B6Nno6vLXeU4Ho_srWA5Ug9SjE_lo0VmB1JIXc8e8PVjBq8jrBsjzEp7or4glKAeH5_CiEg03xSkhBfIgeVccFrwNYr1hhfM6dfFhnlbqtauhEp4DSVliViwnkFFXZkk4scsO09er62HKFqQ_0LDLTM',
  footerPortrait:
    'https://lh3.googleusercontent.com/aida/ALJJyrB_-7GgYVEhcBjcZUYs8770QBuN948GaTyUFmxdwtflUA-j1Jt9hBmWzUZLYZMAJmkqXfh2Bi4Bi2Jy0CgkP6Gsj-BiP0RKHxSim0W93rk-VG1xzs6oWonMQFldEQJmnmvoLP1aCJuMnZamn6L9_2ekOr8c_F98dA3PmGS_f4GCicrDkLKkNFE_aRWO9xKIDV3BkczaQ1Qt3TrsmXrKvjiR4o9hZ7FOtGKHUwwjh3TLI4ag',
} as const;

export const SOCIAL_LINKS = {
  email: 'khareefshaik45@gmail.com',
  githubUrl: 'https://github.com/Khareef21',
  githubLabel: 'github.com/Khareef21',
  linkedinUrl: 'https://linkedin.com/in/khareef-shaik-25332133a',
  linkedinLabel: 'linkedin.com/in/khareef-shaik',
  location: 'Hyderabad, India',
} as const;

export const PROJECTS: ProjectItem[] = [
  {
    index: '01',
    id: 'athletex',
    title: 'AthleteX',
    kind: 'Product',
    homeSubtitle: 'Sports talent AI · Hackathon build',
    archiveSubtitle: 'Sports talent AI · Hackathon build',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrDLxE5VOZaU3yC_z_DqUuhKKMhKJ3_zKcyiBp-a2qDTQSQIGtXY_Ugc2K-v-kPMMTpmWp0GMOpUpVdIUXA2v-dmZh4pWOiFW8MvTdVixfuwxATzbaMCuJZXQSgPvHKfsgPoxzNeY2DUR6CZAxYlQcT6fO2ljjKN0UFh7kLmnwfVg0NaxDoON8ghh01_hLen7KxOkWH14PxJozlkLTQj0mHGg1NHDOGxmAD0DszW0x5PT0ws6QqShC8YGA',
    imageAlt: 'AthleteX sports talent AI analytics interface',
    homeSummary:
      'An AI-powered sports talent assessment platform helping athletes evaluate performance through objective, repeatable digital assessments without specialist equipment.',
    archiveSummary:
      'An AI-powered sports talent assessment platform that helps athletes understand and evaluate their performance through digital assessments and analysis.',
    detailBoxLabel: 'Problem',
    detailBoxText:
      'Talent assessment is often subjective and hard to access, and athletes rarely get repeatable feedback without specialist equipment.',
    homeStack: ['Next.js', 'Python', 'FastAPI', 'Gemini API'],
    archiveStack: ['Next.js', 'React', 'Python', 'FastAPI', 'Gemini API'],
  },
  {
    index: '02',
    id: 'opportunityhub',
    title: 'OpportunityHub',
    kind: 'Product',
    homeSubtitle: 'Student opportunities platform · In development',
    archiveSubtitle: 'Student opportunities platform · In development',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrDGGw0iX5dF8vCdJrIeeDHJeKyIxDn5G25Nxw6zyOJ4UHvkOia5Gq47PL25dsIGAj_R5zvvTUWUfPR8YN3QQ3YL1dTuQ6I2wTXbFU3XUEqKGWMO6geW9Mb2fzJhihgXnaiVYu-jHxpAZbGjczXsGRoanR9WQJMu73gfSrNJyYZaeqbOqnJZvarUlhf7sYWrVXTzme5xjHSITrZlCEdJg-udnsV_USURss_1XugMRLVY90pWK8xUwEjOepxNHAn4og',
    imageAlt: 'OpportunityHub student hackathon and internship discovery interface',
    homeSummary:
      'Discovery platform uniting hackathons, internships, and team formation for Indian CS and AI/ML students, backed by a six-table Supabase model.',
    archiveSummary:
      'A discovery platform that brings together hackathons, internships, and career listings for Indian CS and AI/ML students.',
    detailBoxLabel: 'Contribution',
    detailBoxText:
      'Built the Next.js frontend and designed the six-table Supabase schema for users, listings, bookmarks, submissions, teams, and applications.',
    homeStack: ['Next.js', 'Supabase', 'FastAPI', 'Vercel'],
    archiveStack: ['Next.js', 'Supabase', 'FastAPI', 'Vercel'],
    liveUrl: 'https://opportunity-hub-bay-mu.vercel.app',
  },
  {
    index: '03',
    id: 'inner-balance',
    title: 'Inner Balance',
    kind: 'Concept',
    homeSubtitle: 'Student well-being platform · UI/UX Ideation',
    archiveSubtitle: 'Student well-being platform · Concept',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBo42aJjov0ccPaVn5-W2nvSNVFKjfVJ3-abSz____LeYzYKeWyC6pTcLBCONE3IneFTHwW2jP5HhYW5kxocJ0s9-ik_LKCiip0spOctlUGtlPJt74BXcPAJbFHT7zPb4E-QAAnT9rqtd5TPJtPsmAwZKwM9aulE6ds5UbMSQMhhkK7MvNDA2Y7Na0iaeRUtrNxoOXf4osFJ63r4jMYsEnYpdBYS4_25wsfKN_oCqXe1XeepXtZ1bZDTtgv7oBAQA',
    imageAlt: 'Inner Balance student well-being check-in concept',
    homeSummary:
      'A low-friction check-in concept designed for students navigating academic pressure, built through product planning and editorial UI exploration.',
    archiveSummary:
      'A concept for a student well-being platform, developed through product planning and UI/UX ideation as a focused design exploration.',
    detailBoxLabel: 'Problem',
    detailBoxText:
      'Students under academic pressure often have no simple, low-friction place to check in on their own well-being.',
    homeStack: ['Product Planning', 'UI/UX Ideation'],
    archiveStack: ['Product Planning', 'UI/UX Ideation'],
  },
];

export const LAB_OPPORTUNITIES: LabOpportunity[] = [
  {
    id: 'frontend-ui-intern',
    opportunity: 'Frontend UI Intern',
    category: 'Internship',
    status: 'Open',
    deadline: '2026-12-20',
  },
  {
    id: 'react-component-sprint',
    opportunity: 'React Component Sprint',
    category: 'Hackathon',
    status: 'Open',
    deadline: '2026-12-08',
  },
  {
    id: 'design-system-workshop',
    opportunity: 'Design System Workshop',
    category: 'Workshop',
    status: 'Closed',
    deadline: '2026-10-14',
  },
  {
    id: 'full-stack-trainee',
    opportunity: 'Full Stack Trainee',
    category: 'Internship',
    status: 'Draft',
    deadline: '2027-01-15',
  },
  {
    id: 'accessibility-audit-challenge',
    opportunity: 'Accessibility Audit Challenge',
    category: 'Hackathon',
    status: 'Open',
    deadline: '2026-12-30',
  },
  {
    id: 'api-integration-bootcamp',
    opportunity: 'API Integration Bootcamp',
    category: 'Course',
    status: 'Closed',
    deadline: '2026-08-18',
  },
];

export const ENGINEERING_PRINCIPLES: PrincipleItem[] = [
  {
    index: '01',
    title: 'Components that stay boring',
    description:
      'Small components with explicit props and no hidden state. Reuse comes from clear contracts, not clever abstractions.',
  },
  {
    index: '02',
    title: 'Every state is designed',
    description:
      'Loading, empty, error, and success are part of the feature. They get the same care as the happy path.',
  },
  {
    index: '03',
    title: 'Accessibility by default',
    description:
      'Labels, focus order, keyboard support, and announced changes are built in from the start, not added at the end.',
  },
  {
    index: '04',
    title: 'Evidence over claims',
    description:
      "I'd rather show a working component than describe one. Where a skill is still growing, I say so.",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    code: '01 · Frontend',
    badge: 'Core',
    badgeVariant: 'primary',
    description:
      'Component architecture, accessible state handling, and responsive layouts.',
    items: ['HTML', 'CSS', 'JavaScript', 'React', 'Next.js'],
  },
  {
    code: '02 · Backend & AI',
    badge: 'Applied',
    badgeVariant: 'primary',
    description:
      'REST endpoints, relational schemas, and LLM-assisted evaluation pipelines.',
    items: ['Python', 'FastAPI', 'REST APIs', 'Supabase', 'Gemini API'],
  },
  {
    code: '03 · Tooling & Deploy',
    badge: 'Workflow',
    badgeVariant: 'primary',
    description: 'Version control, preview deployments, and full-stack hosting.',
    items: ['Git', 'GitHub', 'VS Code', 'Vercel', 'Railway'],
  },
  {
    code: '04 · Growing Next',
    badge: 'Learning',
    badgeVariant: 'secondary',
    description:
      'Skills in active practice, promoted to core once shipped in production.',
    items: [
      'TypeScript',
      'Tailwind CSS',
      'shadcn/ui',
      'Accessibility testing',
      'Figma',
    ],
    mutedItems: true,
  },
];

export const ABOUT_PARAGRAPHS: string[] = [
  "I'm a third-year Computer Science student specialising in AI & ML at CMR Institute of Technology, Hyderabad. Most of what I build begins with a practical question: what would make this easier to understand, faster to use, or more reliable?",
  "Through personal projects and hackathons I've worked across web development, API integration, and AI-powered features. The part that has taught me the most is the unglamorous detail: loading and error states, keyboard behaviour, and spacing that holds at every width.",
  "I want to learn how professional teams ship and maintain interfaces, and I'm looking for an internship where I can contribute to real products while learning from experienced engineers.",
];
