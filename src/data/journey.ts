export type JourneyCategory =
  | 'Education'
  | 'Research'
  | 'Publication'
  | 'Competition'
  | 'Project';

export interface JourneyMilestone {
  id: string;
  year: string;
  periodDetail?: string;
  category: JourneyCategory;
  title: string;
  organization?: string;
  description: string;
  isPlaceholder?: boolean;
}

/**
 * Academic & Research Journey Timeline
 *
 * Only confirmed facts are stated directly; unconfirmed dates, institutions,
 * and milestones use explicit placeholders for easy editing.
 */
export const journeyData: JourneyMilestone[] = [
  {
    id: 'journey-publications',
    year: '2026',
    periodDetail: 'Oct — Dec 2026',
    category: 'Publication',
    title: 'arXiv Preprints on Collaborative Reasoning & Agentic Planning',
    organization: 'arXiv:2610.12927 · arXiv:2612.07127',
    description:
      'Released two research preprints: Collaborative Learning and Reasoning over Model Slices and LAMP: Learning Agentic Multidimensional Planning for Image Editing.',
  },
  {
    id: 'journey-relay-champion',
    year: '2026',
    periodDetail: 'November 2026',
    category: 'Competition',
    title:
      'National Champion Award (擂主) — China Youth Science & Technology Innovation Competition (“揭榜挂帅”)',
    organization: 'Project RELAY · Shanghai Jiao Tong University',
    description:
      'Awarded National Champion (擂主) for RELAY, a heterogeneous multi-agent architecture for long-horizon collaboration and cross-device control, advised by Prof. Chen Qian.',
  },
  {
    id: 'journey-research-entry',
    year: '2025',
    periodDetail: '2025 — Present',
    category: 'Research',
    title: 'Undergraduate AI Research',
    organization: 'School of Artificial Intelligence, Shanghai Jiao Tong University',
    description:
      'Conducting research on Multi-Agent Systems, Collaborative LLM Reasoning, and RL Post-Training, with broader exploration toward Collective & Emergent Intelligence.',
  },
  {
    id: 'journey-undergrad',
    year: '2025',
    periodDetail: 'Sept 2025 — 2029 (Expected)',
    category: 'Education',
    title: 'B.Eng. in Artificial Intelligence · Pilot Class for Top-Notch Talents',
    organization: 'School of Artificial Intelligence, Shanghai Jiao Tong University',
    description:
      'Enrolled in the Pilot Class for Top-Notch Talents (Zhiyuan Honors Program), focusing on foundational theories and underlying technologies of artificial intelligence.',
  },
];
