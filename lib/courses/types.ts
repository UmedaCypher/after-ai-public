export type Block =
  | { t: 'p'; text: string }
  | { t: 'h'; text: string }
  | { t: 'list'; items: string[]; ordered?: boolean }
  | { t: 'callout'; tone: 'info' | 'tip' | 'warn'; title: string; text: string }
  | { t: 'prompt'; title: string; text: string }
  | { t: 'compare'; bad: { label: string; text: string }; good: { label: string; text: string } }
  | { t: 'cards'; items: { title: string; text: string }[] }
  | { t: 'chat'; messages: { role: 'user' | 'ai'; text: string }[] }
  | { t: 'keypoints'; items: string[] };

export interface QuizQuestion {
  q: string;
  options: string[];
  answer: number;
  explain: string;
}

export interface Module {
  slug: string;
  title: string;
  minutes: number;
  summary: string;
  objectives: string[];
  blocks: Block[];
  quiz: QuizQuestion[];
}

export interface Course {
  slug: string;
  title: string;
  level: string;
  duration: string;
  free: boolean;
  summary: string;
  audience: string;
  outcomes: string[];
  modules: Module[];
}
