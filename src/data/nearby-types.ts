import type { TopicLang } from './topics';

export interface NearbyCopy {
  name: string;
  lead: string;
  highlights: string;
  transport: string;
  visit: string;
  photoTip: string;
  hours: string;
  admission: string;
  route: string[];
}

export interface NearbyPlace {
  slug: string;
  mapQuery: string;
  source: string;
  photo?: string;
  photoSource?: string;
  hoursSource?: string;
  admissionSource?: string;
  operator?: string;
  address: string;
  rating?: { value: number; count: number; date: string; source: string; platform?: string };
  copy: Record<TopicLang, NearbyCopy>;
}
