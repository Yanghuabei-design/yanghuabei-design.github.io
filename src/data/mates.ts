export interface MateEntry {
  id: string;
  name: string;
  relationship: string;
  note: string;
  /**
   * Local static portrait path under `public/images/mates/`.
   * Leave empty (`''`) to render a clean typographic initials monogram placeholder.
   */
  image: string;
  portraitScale?: number;
  portraitCrop?: { zoom: number; origin: string };
  homepage: string;
  initials?: string;
}

/**
 * Mates — Mentors, Collaborators & Friends
 *
 * Add, remove, or reorder entries freely; `PolaroidStack` dynamically adapts
 * to any number of cards.
 */
export const matesData: MateEntry[] = [
  {
    id: 'yuheng-wang',
    name: 'Yuheng Wang',
    relationship: 'My research mentor',
    note: 'The person who first introduced me to research and taught me so much along the way.',
    image: './images/mates/yuheng-wang.webp',
    homepage: 'https://hendrick-wang.github.io/',
    initials: 'YW',
  },
  {
    id: 'runde-yang',
    name: 'Runde Yang',
    relationship: 'Mentor & Friend',
    note: 'Someone who broadened my horizons, both in research and in life.',
    image: './images/mates/runde-yang-portrait.png',
    portraitScale: 0.94,
    homepage: 'https://sjtufreshman.pages.dev/',
    initials: 'RY',
  },
  {
    id: 'qiran-zhang',
    name: 'Qiran Zhang',
    relationship: 'Research collaborator & Friend',
    note: 'A wonderful collaborator with an open mind and a refreshingly free spirit.',
    image: './images/mates/qiran-zhang.jpg',
    homepage: 'https://positionprivacy.github.io/',
    initials: 'QZ',
  },
  {
    id: 'zerui-zhao',
    name: 'Zerui Zhao',
    relationship: 'Classmate & Challenge Cup teammate',
    note: 'A sunny, easy-going friend who makes working together genuinely enjoyable.',
    image: './images/mates/zerui-zhao.webp',
    homepage: 'https://zzrxs.github.io/',
    initials: 'ZZ',
  },
  {
    id: 'yixuan-zhou',
    name: 'Yixuan Zhou',
    relationship: 'Challenge Cup friend & PRP classmate',
    note: 'I loved working with Yixuan for his quick wit and fresh ideas.',
    image: './images/mates/yixuan-zhou.webp',
    portraitCrop: { zoom: 2.4, origin: '57% 70%' },
    homepage: 'https://yixuanzhou823-droid.github.io/',
    initials: 'YZ',
  },
];
