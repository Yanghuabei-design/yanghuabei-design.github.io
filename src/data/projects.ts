export interface ProjectEntry {
  id: string;
  indexLabel: string;
  name: string;
  subtitle: string;
  date: string;
  affiliation: string;
  advisor?: string;
  award?: string;
  description: string;
  tags: string[];
  logoImage?: string;
  logoAlt?: string;
  newsUrl?: string;
  projectUrl?: string;
  codeUrl?: string;
  paperUrl?: string;
}

export const projectsData: ProjectEntry[] = [
  {
    id: 'relay',
    indexLabel: '01',
    name: 'RELAY',
    subtitle:
      'A Heterogeneous Multi-Agent Architecture for Long-Horizon Collaboration and Cross-Device Control',
    date: 'November 2026',
    affiliation: 'Shanghai Jiao Tong University',
    advisor: 'Prof. Chen Qian',
    award:
      'National Champion Award (擂主), 2026 China Youth Science and Technology Innovation Competition (“揭榜挂帅”)',
    description:
      'A dynamic multi-agent framework featuring cross-device collaboration, hierarchical memory, and resilient fault recovery for autonomous execution of long-horizon complex tasks.',
    tags: [
      'Multi-Agent Systems',
      'Dynamic Orchestration',
      'Long-Horizon Tasks',
    ],
    logoImage: './images/projects/relay-logo.svg',
    logoAlt: 'RELAY Official Project Emblem',
    newsUrl: 'https://mp.weixin.qq.com/s/Qh8la0kfyDI1fChji0tcag',
  },
];
