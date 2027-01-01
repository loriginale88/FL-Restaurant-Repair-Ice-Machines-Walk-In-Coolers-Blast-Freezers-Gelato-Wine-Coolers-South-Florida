/**
 * Business details used across every page, the footer and structured data.
 * Change them here and the whole site updates.
 */
export const business = {
  name: 'Restaurant Repair USA',
  region: 'South Florida',
  phoneDisplay: '(866) 627-7889',
  phoneE164: '+18666277889',
  phoneSchema: '+1-866-627-7889',
  email: 'Support@RestaurantRepairUSA.com',
  counties: ['Broward', 'Palm Beach', 'Martin'] as const,
  /**
   * Where the site's request forms are delivered, by FormSubmit (formsubmit.co, no account).
   * The very first submission makes FormSubmit email a one-time "Activate Form" link to this
   * address; click it once and every later submission arrives as an email. After activation,
   * FormSubmit can give a random alias string that can replace the address here (keeps it out
   * of the page source).
   */
  formsTo: 'Support@RestaurantRepairUSA.com',
  /** Formspree form ID (the part after /f/). Empty keeps FormSubmit. */
  formspreeId: '',
  /** Lead bot address ending in /lead (see bots/leadbot). Empty turns the copy off. */
  leadBotUrl: '',
  /** Languages customers can be served in. */
  languages: ['English', 'Spanish'] as const,
  tagline: 'Commercial kitchen equipment and refrigeration repair for South Florida restaurants',
  description:
    'Commercial kitchen equipment and refrigeration repair for restaurants, bars, hotels and food businesses in Broward, Palm Beach and Martin counties: ice machines, walk-ins, reach-ins, ovens, fryers, dish machines, espresso machines and more, with 24/7 emergency service.',
};

export const telHref = `tel:${business.phoneE164}`;
export const mailHref = `mailto:${business.email.toLowerCase()}`;
