import type { TopicLang } from './topics';

export type VisitGuide = {
  advice: string;
  about: string;
  discovery: string;
  stay: string;
  faq: { q: string; a: string }[];
};

export type VisitGuides = Record<string, Record<TopicLang, VisitGuide>>;
