/** A string in each language the site speaks. */
export interface Localized {
  en: string;
  fr: string;
}

export interface Shot {
  src: string;
  width: number;
  height: number;
}

export type SurfaceIcon = 'web' | 'api' | 'mobile' | 'infra' | 'device' | 'ai' | 'chart';

export interface CaseFeature {
  /** One image shows full width; two sit side by side; none makes it a text card. */
  images: Shot[];
  title: Localized;
  body: Localized;
  points: Localized[];
}

export interface CaseChapter {
  id: string;
  icon: SurfaceIcon;
  title: Localized;
  summary: Localized;
  /** Single phone screens shown in a row above the features. */
  strip?: Array<{ src: string; label: Localized }>;
  features: CaseFeature[];
}

export interface CaseStudy {
  slug: string;
  /** The project's number in the homepage list. */
  index: string;
  title: string;
  type: Localized;
  tagline: Localized;
  /** Copy with **keywords** marked for highlighting. */
  intro: Localized;
  links: { demo?: string; site?: string; appStore?: string; playStore?: string; github?: string };
  cover: Shot;
  facts: Array<{ label: Localized; value: Localized }>;
  overview: { title: Localized; body: Localized[] };
  numbers: Array<{ value: string; label: Localized }>;
  platform: {
    title: Localized;
    summary: Localized;
    parts: Array<{ icon: SurfaceIcon; name: Localized; body: Localized; stack: string[] }>;
  };
  chapters: CaseChapter[];
  releases?: {
    title: Localized;
    summary: Localized;
    items: Array<{ version: string; notes: Localized[] }>;
  };
}
