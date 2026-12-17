export interface JourneyMilestone {
  id: string;
  date: `${number}-${number}-${number}`;
  category: 'Education' | 'Research' | 'Publication' | 'Competition';
  mark: 'sjtu' | 'prp' | 'slices' | 'relay' | 'lamp';
  title: string;
  description: string;
  figure?: { src: string; alt: string; arxiv: string };
}

export const journeyData: JourneyMilestone[] = [
  {
    id: 'journey-undergrad',
    date: '2025-09-15',
    category: 'Education',
    mark: 'sjtu',
    title: 'School of Artificial Intelligence, Shanghai Jiao Tong University',
    description:
      'I joined SAI at SJTU to study artificial intelligence in the Pilot Class for Top-Notch Talents (B.Eng., Class of 2029).',
  },
  {
    id: 'journey-prp',
    date: '2026-03-02',
    category: 'Research',
    mark: 'prp',
    title: 'Research and Development of Large Model-Driven Multi-Agent Platform',
    description:
      'I began exploring multi-agent collaboration, language model reasoning, and reinforcement learning in 2025. Joining this PRP project brought me to Prof. Chen Qian, who has guided my research ever since.',
  },
  {
    id: 'journey-slices',
    date: '2026-10-09',
    category: 'Publication',
    mark: 'slices',
    title: 'Collaborative Learning and Reasoning over Model Slices',
    description:
      'We shared our results on how smaller models can work together through model slicing.',
    figure: {
      src: './images/publications/collaborative-learning-framework.webp',
      alt: 'Model slicing and pyramid supervision for collaborative reasoning',
      arxiv: '2610.12927',
    },
  },
  {
    id: 'journey-relay-champion',
    date: '2026-11-22',
    category: 'Competition',
    mark: 'relay',
    title: 'RELAY · National Champion (擂主)',
    description:
      'Our team won the national championship at the China Youth Science and Technology Innovation Competition (“揭榜挂帅”) with RELAY, a multi-agent system for cross-device collaboration advised by Prof. Chen Qian.',
  },
  {
    id: 'journey-lamp',
    date: '2026-12-04',
    category: 'Publication',
    mark: 'lamp',
    title: 'LAMP: Learning Agentic Multidimensional Planning for Image Editing',
    description:
      'We released LAMP, a planning framework for iterative image editing.',
    figure: {
      src: './images/publications/lamp-framework.webp',
      alt: 'LAMP planning and verification loop for iterative image editing',
      arxiv: '2612.07127',
    },
  },
];
