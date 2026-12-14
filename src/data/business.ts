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
  counties: ['Miami-Dade', 'Broward', 'Palm Beach'] as const,
  tagline: 'Commercial refrigeration repair for South Florida restaurants',
  description:
    'Commercial refrigeration repair for restaurants, bars, hotels and food businesses in Miami-Dade, Broward and Palm Beach counties: ice machines, walk-in coolers and freezers, blast chillers, gelato machines and wine coolers.',
};

export const telHref = `tel:${business.phoneE164}`;
export const mailHref = `mailto:${business.email.toLowerCase()}`;
