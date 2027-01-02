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
   * The Formspree form every request form on the site posts to (https://formspree.io/f/<id>).
   * Formspree emails each request to the address set on that form in the Formspree dashboard and
   * keeps a copy there. To send requests to a different form, change only this ID.
   */
  formspreeId: 'mzegqbed',
  /** Languages customers can be served in. */
  languages: ['English', 'Spanish'] as const,
  tagline: 'Commercial kitchen equipment and refrigeration repair for South Florida restaurants',
  description:
    'Commercial kitchen equipment and refrigeration repair for restaurants, bars, hotels and food businesses in Broward, Palm Beach and Martin counties: ice machines, walk-ins, reach-ins, ovens, fryers, dish machines, espresso machines and more, with 24/7 emergency service.',
};

export const telHref = `tel:${business.phoneE164}`;
export const mailHref = `mailto:${business.email.toLowerCase()}`;
