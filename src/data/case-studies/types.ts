import type { Lang } from '@/i18n/ui';

/** A value written once per language. */
export type Localized<T> = Record<Lang, T>;

/**
 * A responsive WebP image in /public.
 * Files are named `${base}-${width}.webp` for every width in `widths`.
 */
export type CaseImage = {
  base: string;
  widths: number[];
  /** Intrinsic size of the largest file (used for width/height, so CLS stays 0). */
  w: number;
  h: number;
  alt: Localized<string>;
};

export type CaseStat = {
  value: string;
  label: string;
  /** Short source label shown under the number (e.g. "Search Console"). */
  source?: string;
};

export type CaseStep = { year: string; title: string; body: string };

export type CaseService = {
  key: 'logo' | 'social' | 'ads' | 'web' | 'seo' | 'tracking' | 'listings';
  title: string;
  body: string;
  points?: string[];
};

export type CaseMetric = { value: string; label: string; detail?: string };

export type CaseScreen = {
  image: CaseImage;
  device: 'desktop' | 'mobile';
  label: Localized<string>;
};

export type ChartPoint = {
  /** YYYY-MM */
  month: string;
  value: number;
  /** Month with incomplete data (drawn lighter). */
  partial?: boolean;
};

/** Section names a study can re-title when the default wording doesn't fit (e.g. "The build" instead of "The rebuild"). */
export type CaseLabelKey = 'challenge' | 'timeline' | 'rebuild' | 'screens' | 'gallery';

export type CaseStudy = {
  slug: string;
  client: string;
  /** Hero title split into fixed lines, so a late web font can't re-wrap it (CLS). Defaults to [all but last word, last word]. */
  titleLines?: string[];
  years: { from: string; to: string };
  live: { href: string; label: string };
  meta: Localized<{ title: string; description: string }>;
  summary: Localized<string>;
  roles: Localized<string[]>;
  /** Optional per-language overrides for section labels. */
  labels?: Localized<Partial<Record<CaseLabelKey, string>>>;
  heroStats: Localized<CaseStat[]>;
  heroImage: CaseImage;
  logo: CaseImage;
  challenge: Localized<{ heading: string; body: string[] }>;
  timeline: Localized<CaseStep[]>;
  services: Localized<CaseService[]>;
  rebuild: {
    heading: Localized<string>;
    body: Localized<string[]>;
    features: Localized<string[]>;
    stack: string[];
    scores: Localized<{ value: string; label: string }[]>;
    scoresNote: Localized<string>;
    /** Optional: leave out when there is no earlier version worth comparing. */
    compare?: { before: CaseImage; after: CaseImage; beforeLabel: Localized<string>; afterLabel: Localized<string> };
    screens: CaseScreen[];
  };
  impact: {
    heading: Localized<string>;
    intro: Localized<string>;
    metrics: Localized<CaseMetric[]>;
    /** Optional: leave out when the numbers are too thin to chart. */
    chart?: {
      title: Localized<string>;
      points: ChartPoint[];
      /** First month (YYYY-MM) of the new site; bars from here on are highlighted. */
      launch: string;
      launchLabel: Localized<string>;
      legend: Localized<{ before: string; after: string; partial: string }>;
      /** Optional dashed reference line. */
      reference?: { value: number; label: Localized<string> };
    };
    sources: Localized<string[]>;
  };
  gallery: {
    heading: Localized<string>;
    intro: Localized<string>;
    items: CaseImage[];
  };
  testimonial?: {
    quote: Localized<string>;
    author: string;
    role: Localized<string>;
    /** Languages where the quote is a translation of the original. */
    translatedIn?: Lang[];
  };
};
