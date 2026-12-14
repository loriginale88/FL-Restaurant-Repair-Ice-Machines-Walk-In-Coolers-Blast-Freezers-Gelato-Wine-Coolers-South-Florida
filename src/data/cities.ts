import type { City, County } from './types';
import { palmBeachCities, cityDetails } from './cities-palm-beach';
import { martinCities } from './cities-martin';

export type { City, County, CityDetail } from './types';

const baseCities: City[] = [
  {
    slug: 'fort-lauderdale',
    name: 'Fort Lauderdale',
    county: 'Broward',
    neighborhoods: ['Las Olas Boulevard', 'Flagler Village', 'Victoria Park', 'Fort Lauderdale Beach', '17th Street'],
    intro:
      'Fort Lauderdale’s dining runs along Las Olas Boulevard, through Flagler Village and out to the beach, with hotel kitchens, waterfront bars and a busy marina scene.',
    note: {
      title: 'Waterfront equipment',
      body: 'Salt air off the beach and the Intracoastal corrodes condenser coils fast. Condensing units near the water need regular coil checks.',
    },
    nearby: ['hollywood', 'pompano-beach', 'boca-raton'],
  },
  {
    slug: 'hollywood',
    name: 'Hollywood',
    county: 'Broward',
    neighborhoods: ['Downtown Hollywood', 'Young Circle', 'Hollywood Beach Broadwalk', 'Hollywood Boulevard'],
    intro:
      'Hollywood mixes the restaurants and bars of downtown around Young Circle with the busy Broadwalk on Hollywood Beach, where open-air bars depend on ice all day.',
    note: {
      title: 'Open-air bars and ice production',
      body: 'Outdoor and open-air bars push ice machines hard in summer heat. Where the machine sits and how its condenser breathes make a big difference in production.',
    },
    nearby: ['fort-lauderdale', 'pompano-beach'],
  },
  {
    slug: 'pompano-beach',
    name: 'Pompano Beach',
    county: 'Broward',
    neighborhoods: ['Pompano Beach Pier', 'Atlantic Boulevard', 'Lighthouse Point', 'Downtown Pompano'],
    intro:
      'Pompano Beach’s restaurant scene has grown around the redeveloped beachfront and pier, with more kitchens along Atlantic Boulevard and in nearby Lighthouse Point.',
    note: {
      title: 'Seafood kitchens',
      body: 'Seafood-focused kitchens lean heavily on ice machines for display and prep, and on walk-ins that are opened constantly during service.',
    },
    nearby: ['fort-lauderdale', 'boca-raton', 'hollywood'],
  },
  {
    slug: 'boca-raton',
    name: 'Boca Raton',
    county: 'Palm Beach',
    neighborhoods: ['Mizner Park', 'Royal Palm Place', 'Downtown Boca', 'Town Center area'],
    intro:
      'Boca Raton’s restaurants range from Mizner Park and Royal Palm Place to private clubs with large, high-volume banquet kitchens.',
    note: {
      title: 'Clubs and banquet kitchens',
      body: 'Clubs and banquet kitchens often run several walk-ins, blast chillers and ice machines at once. Planned maintenance across all of them prevents failures during events.',
    },
    nearby: ['delray-beach', 'pompano-beach', 'fort-lauderdale'],
  },
  {
    slug: 'delray-beach',
    name: 'Delray Beach',
    county: 'Palm Beach',
    neighborhoods: ['Atlantic Avenue', 'Pineapple Grove', 'Delray beachfront', 'Congress Avenue'],
    intro:
      'Delray Beach’s restaurant row along Atlantic Avenue and Pineapple Grove stays busy well into the night, with bars and patios that go through a lot of ice.',
    note: {
      title: 'Patio service and open storefronts',
      body: 'Patio service and open storefronts let heat and humidity into the building. Reach-ins and ice machines near the front work harder than their ratings assume.',
    },
    nearby: ['boca-raton', 'west-palm-beach'],
  },
  {
    slug: 'west-palm-beach',
    name: 'West Palm Beach',
    county: 'Palm Beach',
    neighborhoods: ['Clematis Street', 'Rosemary Square', 'Northwood Village', 'Palm Beach island'],
    intro:
      'West Palm Beach’s dining runs from Clematis Street and Rosemary Square to Northwood Village, with hotel and club kitchens across the bridge on Palm Beach.',
    note: {
      title: 'Equipment in tight downtown spaces',
      body: 'Older downtown buildings often have equipment tucked into tight spaces with poor ventilation. Relocating or venting a condenser can fix chronic overheating.',
    },
    nearby: ['delray-beach', 'boca-raton'],
  },
];

/** Palm Beach County cities, south to north. */
const PALM_BEACH_ORDER = [
  'boca-raton', 'delray-beach', 'boynton-beach', 'lake-worth-beach',
  'wellington', 'west-palm-beach', 'palm-beach-gardens', 'jupiter',
];

export const cities: City[] = [
  ...baseCities.filter((c) => c.county === 'Broward'),
  ...[...baseCities.filter((c) => c.county === 'Palm Beach'), ...palmBeachCities].sort(
    (a, b) => PALM_BEACH_ORDER.indexOf(a.slug) - PALM_BEACH_ORDER.indexOf(b.slug),
  ),
  ...martinCities,
].map((c) => ({ ...c, details: c.details ?? cityDetails[c.slug] }));

/** Service area, south to north. */
export const counties: readonly County[] = ['Broward', 'Palm Beach', 'Martin'] as const;

export const cityBySlug = (slug: string) => cities.find((c) => c.slug === slug);
export const citiesInCounty = (county: string) => cities.filter((c) => c.county === county);
