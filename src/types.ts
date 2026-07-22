export interface MonographProject {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  year: string;
  issue: string;
  category: 'Design Architecture' | 'Frontend Engineering' | 'Generative Web' | 'Interactive Systems';
  location: string;
  readingTime: string;
  clientOrContext: string;
  summary: string;
  architectureNotes: string[];
  materialsAndCraft: string[];
  image: string;
  aspectRatio?: string;
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  typography: string;
  colorPaletteHex: string[];
}

export interface EditorialEssay {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  issueNumber: string;
  category: string;
  readTime: string;
  excerpt: string;
  contentMarkdown: string;
  keyTakeaways: string[];
}

export interface StudioPrinciple {
  number: string;
  kanji: string;
  title: string;
  subtitle: string;
  description: string;
}

export interface ColophonInfo {
  publication: string;
  issue: string;
  year: string;
  typographyHeading: string;
  typographyBody: string;
  typographyMono: string;
  palettes: { name: string; hex: string }[];
  framework: string;
  buildTime: string;
  designer: string;
  locationCoordinates: string;
}
