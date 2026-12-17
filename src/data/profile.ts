export interface ResearchDirection {
  id: string;
  number: string;
  title: string;
  description: string;
  keywords: string[];
}

export interface SocialLinks {
  github: string;
  googleScholar: string;
  email: string;
  emailAddress: string;
  cvPath?: string;
}

export interface InstitutionLink {
  name: string;
  url: string;
  logoPath: string;
  logoAlt: string;
}

export interface EducationEntry {
  university: InstitutionLink;
  school: InstitutionLink;
  degree: string;
  period: string;
  notes?: string;
}

export interface ProfileData {
  name: string;
  greetingLine: string;
  displayNameUpper: string;
  tagline: string;
  corePhilosophy: string;
  roleLine: string;
  schoolAffiliation: InstitutionLink;
  universityAffiliation: InstitutionLink;
  interestSummary: string[];
  portraitVertical: string;
  portraitWide: string;
  shortBio: string;
  education: EducationEntry[];
  links: SocialLinks;
  closingQuote: string;
  researchSubtitle: string;
  researchDirections: ResearchDirection[];
}

const SAI_LINK: InstitutionLink = {
  name: 'School of Artificial Intelligence',
  url: 'https://sai.sjtu.edu.cn/',
  logoPath: './images/logos/sai-logo-white.svg',
  logoAlt: 'SJTU School of Artificial Intelligence Logo',
};

const SJTU_LINK: InstitutionLink = {
  name: 'Shanghai Jiao Tong University',
  url: 'https://www.sjtu.edu.cn/',
  logoPath: './images/logos/sjtu-emblem-white.svg',
  logoAlt: 'Shanghai Jiao Tong University Emblem',
};

export const profileData: ProfileData = {
  name: 'Zhuohan Bao',
  greetingLine: 'Hi, welcome, this is',
  displayNameUpper: 'ZHUOHAN BAO',
  tagline: 'Exploring More Interesting Intelligence.',
  corePhilosophy: 'A Personal Space for Exploring Intelligent Systems.',
  roleLine: 'Undergraduate Student · AI Researcher',
  schoolAffiliation: SAI_LINK,
  universityAffiliation: SJTU_LINK,
  interestSummary: [
    'Multi-Agent Systems',
    'LLMs',
    'RL Post-Training',
    'Emergent Intelligence',
  ],
  portraitVertical: './images/portrait-vertical.webp',
  portraitWide: './images/portrait-wide.webp',
  shortBio:
    'I am an undergraduate in the Pilot Class for Top-Notch Talents (Class of 2029), investigating how intelligent agents reason, collaborate, and self-evolve across complex environments.',
  education: [
    {
      university: SJTU_LINK,
      school: SAI_LINK,
      degree: 'B.Eng. in Artificial Intelligence',
      period: '2025 — 2029 (Expected)',
      notes: 'Pilot Class for Top-Notch Talents (Zhiyuan Honors Program)',
    },
  ],
  links: {
    github: 'https://github.com/Yanghuabei-design',
    googleScholar: 'https://scholar.google.com/citations?user=OyDQJggAAAAJ',
    email: 'mailto:yiyanghuabei@outlook.com',
    emailAddress: 'yiyanghuabei@outlook.com',
    // Set cvPath once the official CV is available.
  },
  closingQuote: 'Curiosity drives discovery.',
  researchSubtitle:
    'Building more capable, collaborative and self-evolving intelligent systems.',
  researchDirections: [
    {
      id: 'multi-agent-systems',
      number: '01',
      title: 'Multi-Agent Systems',
      description:
        'Self-evolving organizations, agent collaboration and coordination.',
      keywords: [
        'Self-Evolving Topologies',
        'Collective Coordination',
        'Emergent Division of Labor',
      ],
    },
    {
      id: 'llm-reasoning',
      number: '02',
      title: 'LLM Reasoning',
      description:
        'Heterogeneous model collaboration and collaborative reasoning.',
      keywords: [
        'Heterogeneous Models',
        'Collaborative Reasoning',
        'Cross-Model Reassessment',
      ],
    },
    {
      id: 'rl-post-training',
      number: '03',
      title: 'RL Post-Training',
      description:
        'Reinforcement learning post-training, policy optimization, and autonomous self-improvement of foundation models and agents.',
      keywords: [
        'Agentic RL',
        'Reasoning Post-Training',
        'Policy Optimization',
      ],
    },
    {
      id: 'collective-emergent-intelligence',
      number: '04',
      title: 'Collective & Emergent Intelligence',
      description:
        'Exploring swarm dynamics, emergent capabilities, and world modeling across open-ended agent-environment interactions.',
      keywords: [
        'Emergent Behaviors',
        'Swarm & Collective Intelligence',
        'World Modeling',
      ],
    },
  ],
};
