/**
 * Shared content types. Data files (services, guides, cities, Spanish pages)
 * import from here so they can be written and checked independently.
 */

export type IconName =
  | 'ice' | 'walkin' | 'blast' | 'gelato' | 'wine'
  | 'fridge' | 'clock' | 'oven' | 'pizza' | 'fryer' | 'dish'
  | 'espresso' | 'mixer' | 'steam' | 'wrench' | 'clipboard';

/** Groups services on the home and services pages. */
export type ServiceCategory = 'refrigeration' | 'kitchen' | 'programs';

export interface Faq { q: string; a: string }

export interface Service {
  slug: string;
  name: string;
  /** Short name for nav, cards and breadcrumbs. */
  short: string;
  icon: IconName;
  category: ServiceCategory;
  serviceType: string;
  /** Page <title>, 60 characters or fewer. */
  title: string;
  /** Meta description, 160 characters or fewer. */
  description: string;
  h1: string;
  /** One or two sentences for the service card. */
  card: string;
  /** Two paragraphs: [0] is the hero lede, [1] the opening paragraph below it. */
  intro: [string, string];
  /** Heading for the problems section. Defaults to "Problems we fix on {short}". */
  problemsTitle?: string;
  problems: { title: string; body: string }[];
  /** What a technician checks on the visit. */
  checks: string[];
  /** Owner-level care between visits. */
  care: string[];
  faqs: Faq[];
  /** Slug of a related troubleshooting guide, if there is one. */
  guide?: string;
  /** Show the maintenance plans (Quarterly/Monthly) and the plan quote form on this page. */
  showPlans?: boolean;
  /** Short owner-confirmed trust points shown under the hero buttons. */
  heroPoints?: string[];
  /** A link card to a related page, shown after the service-call section (e.g. repair → sales). */
  crossSell?: { eyebrow: string; title: string; text: string; path: string; label: string };
  /** Optional brand figure for the page, e.g. the PM service tag. Image paths are relative to the site root. */
  figure?: {
    src: string;
    src2x?: string;
    width: number;
    height: number;
    alt: string;
    eyebrow: string;
    title: string;
    text: string;
    points?: string[];
  };
}

export interface GuideSection {
  heading: string;
  paragraphs?: string[];
  /** Numbered steps. */
  steps?: string[];
  /** Bulleted list. */
  bullets?: string[];
}

export interface Guide {
  slug: string;
  /** Page <title>, 60 characters or fewer. */
  title: string;
  /** Meta description, 160 characters or fewer. */
  description: string;
  h1: string;
  /** One or two sentences for the guide card. */
  card: string;
  icon: IconName;
  intro: string[];
  /** Safety note shown before the checks. */
  safety: string;
  sections: GuideSection[];
  /** Signs it's time to stop and call. */
  callWhen: string[];
  /** Slug of the matching service page. */
  service: string;
  faqs: Faq[];
}

export interface ChecklistGroup {
  equipment: string;
  items: { text: string; pro?: boolean }[];
}

export interface ChecklistSection {
  heading: string;
  /** Who owns it, e.g. "Closing crew, about 10 minutes, no tools". */
  owner: string;
  groups: ChecklistGroup[];
}

export interface Checklist {
  title: string;
  description: string;
  h1: string;
  intro: string[];
  /** Explains what PRO means: gas, refrigerant and electrical work is for certified technicians. */
  proNote: string;
  sections: ChecklistSection[];
}

export type County = 'Broward' | 'Palm Beach' | 'Martin';

export interface CityDetail { title: string; body: string }

export interface City {
  slug: string;
  name: string;
  county: County;
  neighborhoods: string[];
  intro: string;
  note: { title: string; body: string };
  nearby: string[];
  /** Extra local sections shown on the city page. */
  details?: CityDetail[];
}

export interface TextSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
}

export interface AboutPage {
  title: string;
  description: string;
  h1: string;
  lede: string;
  sections: TextSection[];
}

/** Spanish pages. `en` is the matching English path, for hreflang. */
export interface EsService {
  slug: string;
  en: string;
  name: string;
  title: string;
  description: string;
  h1: string;
  lede: string;
  sections: TextSection[];
  faqs: Faq[];
}

export interface EsHome {
  title: string;
  description: string;
  h1: string;
  lede: string;
  sections: TextSection[];
  faqs: Faq[];
}
