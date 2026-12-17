export type PublicationStatus =
  | 'Submitted'
  | 'Under Review'
  | 'Accepted'
  | 'Published';

export interface AuthorItem {
  name: string;
  isMe?: boolean;
  equalContribution?: boolean;
  projectLead?: boolean;
  corresponding?: boolean;
}

export interface Publication {
  id: string;
  indexLabel: string;
  title: string;
  authors: AuthorItem[];
  venue: string;
  arxivId?: string;
  year: string;
  /**
   * Leave `status` undefined while the manuscript is an arXiv preprint.
   * Once accepted, set e.g. `venue: 'ICLR'`, `status: 'Accepted'`, and `acceptedUrl: 'https://...'`
   * to display the acceptance badge and official proceeding link automatically.
   */
  status?: PublicationStatus;
  description: string;
  tags: string[];
  coverImage: string;
  coverImageFull?: string;
  coverAlt?: string;
  arxivUrl?: string;
  codeUrl?: string;
  acceptedUrl?: string;
  projectUrl?: string;
  bibtex: string;
}

export const publicationsData: Publication[] = [
  {
    id: 'collaborative-learning-model-slices',
    indexLabel: '01',
    title: 'Collaborative Learning and Reasoning over Model Slices',
    authors: [
      { name: 'Yuheng Wang', equalContribution: true },
      { name: 'Runde Yang', equalContribution: true },
      { name: 'Zhuohan Bao', isMe: true },
      { name: 'Qiran Zhang' },
      { name: 'Huatao Li' },
      { name: 'Yiyang Zheng' },
      { name: 'Lin Wu' },
      { name: 'Jingru Fan' },
      { name: 'Shu Yao' },
      { name: 'Yihan Li' },
      { name: 'Zhi Li' },
      { name: 'Chen Qian', corresponding: true },
    ],
    venue: 'arXiv',
    arxivId: '2610.12927',
    year: '2026',
    description:
      'Replaces a single large language model with smaller, heterogeneous collaborators via model slicing under a comparable parameter budget to overcome single-model reasoning blind spots and error propagation. Trained with pyramid supervision—combining protocol distillation and step-level supervision—the heterogeneous models match or outperform the original large model and RL-based multi-agent baselines with higher inference efficiency.',
    tags: ['Collaborative Learning', 'Model Slicing', 'Multi-Agent Reasoning'],
    // Alternative method diagram also available at: './images/publications/collaborative-learning-framework.webp'
    coverImage: './images/publications/collaborative-learning-teaser.webp',
    coverImageFull:
      './images/publications/collaborative-learning-teaser-full.webp',
    coverAlt:
      'Teaser diagram of Collaborative Learning and Reasoning over Model Slices',
    arxivUrl: 'https://arxiv.org/abs/2610.12927',
    codeUrl: 'https://github.com/SJTUFreshman/collaborative-learning',
    acceptedUrl: '',
    bibtex: `@misc{wang2026collaborativelearningreasoningmodel,
      title={Collaborative Learning and Reasoning over Model Slices},
      author={Yuheng Wang and Runde Yang and Zhuohan Bao and Qiran Zhang and Huatao Li and Yiyang Zheng and Lin Wu and Jingru Fan and Shu Yao and Yihan Li and Zhi Li and Chen Qian},
      year={2026},
      eprint={2610.12927},
      archivePrefix={arXiv},
      primaryClass={cs.AI},
      url={https://arxiv.org/abs/2610.12927}
}`,
  },
  {
    id: 'lamp-multidimensional-planning',
    indexLabel: '02',
    title: 'LAMP: Learning Agentic Multidimensional Planning for Image Editing',
    authors: [
      { name: 'Yuheng Wang', projectLead: true },
      { name: 'Zhuohan Bao', isMe: true },
      { name: 'Runde Yang' },
      { name: 'Qiran Zhang' },
      { name: 'Fengyuan Ran' },
      { name: 'Ruijie Shi' },
      { name: 'Qi He' },
      { name: 'Haijie Gu' },
      { name: 'Lei Xiao' },
      { name: 'Shijia E', corresponding: true },
      { name: 'Chen Qian', corresponding: true },
    ],
    venue: 'arXiv',
    arxivId: '2612.07127',
    year: '2026',
    description:
      'Introduces an agentic multidimensional planning framework for selective iterative image refinement over fixed black-box image models. By predicting cross-dimensional quality gains and content-preservation risks prior to execution—paired with protected-score rollback and revision memory—LAMP resolves target defects without degrading satisfactory visual attributes.',
    tags: ['Agentic Planning', 'Action-Effect Prediction', 'Image Editing'],
    // Alternative framework diagram also available at: './images/publications/lamp-framework.webp'
    coverImage: './images/publications/lamp-teaser.webp',
    coverImageFull: './images/publications/lamp-teaser-full.webp',
    coverAlt:
      'Teaser diagram of LAMP: Learning Agentic Multidimensional Planning for Image Editing',
    arxivUrl: 'https://arxiv.org/abs/2612.07127',
    codeUrl: 'https://github.com/Yanghuabei-design/LAMP-Tencent',
    acceptedUrl: '',
    bibtex: `@misc{wang2026lamplearningagenticmultidimensional,
      title={LAMP: Learning Agentic Multidimensional Planning for Image Editing},
      author={Yuheng Wang and Zhuohan Bao and Runde Yang and Qiran Zhang and Fengyuan Ran and Ruijie Shi and Qi He and Haijie Gu and Lei Xiao and Shijia E and Chen Qian},
      year={2026},
      eprint={2612.07127},
      archivePrefix={arXiv},
      primaryClass={cs.CV},
      url={https://arxiv.org/abs/2612.07127}
}`,
  },
];
