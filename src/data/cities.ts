import type { City, County } from './types';
import { palmBeachCities, cityDetails } from './cities-palm-beach';

export type { City, County, CityDetail } from './types';

const baseCities: City[] = [
  {
    slug: 'miami',
    name: 'Miami',
    county: 'Miami-Dade',
    neighborhoods: ['Brickell', 'Downtown', 'Wynwood', 'Midtown', 'Design District', 'Little Havana', 'Coconut Grove', 'Little River'],
    intro:
      'Miami’s restaurant scene runs from high-volume Brickell towers to chef-driven kitchens in Wynwood and the Design District, plus the cafeterias and coffee windows of Little Havana. Many kitchens run late and many are tight, which puts ice machines and reach-ins in hot, cramped spots.',
    note: {
      title: 'High-rise and mixed-use buildings',
      body: 'In towers and mixed-use buildings, condensing units often sit on the roof or in a shared mechanical room. Arranging building access before a service visit saves time.',
    },
    nearby: ['miami-beach', 'coral-gables', 'doral', 'hialeah'],
  },
  {
    slug: 'miami-beach',
    name: 'Miami Beach',
    county: 'Miami-Dade',
    neighborhoods: ['South Beach', 'Ocean Drive', 'Collins Avenue', 'Sunset Harbour', 'Mid-Beach', 'North Beach'],
    intro:
      'From Ocean Drive and Collins Avenue to Sunset Harbour, Miami Beach kitchens and hotel bars run hard, especially in peak season. Pool bars and beach service go through a lot of ice, and hotel walk-ins rarely get a break.',
    note: {
      title: 'Salt air and condenser coils',
      body: 'Salt air corrodes condenser coils and outdoor condensing units quickly on the beach. Regular coil cleaning and inspection matter more here than they do inland.',
    },
    nearby: ['miami', 'aventura', 'coral-gables'],
  },
  {
    slug: 'coral-gables',
    name: 'Coral Gables',
    county: 'Miami-Dade',
    neighborhoods: ['Miracle Mile', 'Giralda Plaza', 'Downtown Gables', 'Merrick Park', 'University of Miami area'],
    intro:
      'Coral Gables packs fine dining along Miracle Mile and Giralda Plaza, hotel kitchens, and university dining near the University of Miami into a compact downtown.',
    note: {
      title: 'Older buildings, tight equipment spaces',
      body: 'Many Gables restaurants sit in older buildings with little room for equipment. Airflow around ice machines and condensing units is often the first thing to check when equipment runs hot.',
    },
    nearby: ['miami', 'doral', 'miami-beach'],
  },
  {
    slug: 'doral',
    name: 'Doral',
    county: 'Miami-Dade',
    neighborhoods: ['Downtown Doral', 'CityPlace Doral', 'NW 25th Street corridor', 'Airport west'],
    intro:
      'Doral sits next to Miami International Airport and is home to warehouses, food distributors and commissary kitchens, alongside a busy restaurant scene in Downtown Doral and CityPlace.',
    note: {
      title: 'Commissary and distribution walk-ins',
      body: 'Large walk-ins and blast freezers in distribution and commissary operations hold a lot of product at once. Temperature logging and alarms are worth the investment here.',
    },
    nearby: ['miami', 'hialeah', 'coral-gables'],
  },
  {
    slug: 'hialeah',
    name: 'Hialeah',
    county: 'Miami-Dade',
    neighborhoods: ['Palm Avenue', 'West 49th Street', 'Okeechobee Road corridor', 'Hialeah Gardens'],
    intro:
      'Hialeah is full of bakeries, cafeterias and family restaurants, many of them opening early and running display cases, ice machines and walk-ins all day.',
    note: {
      title: 'Display cases in humid weather',
      body: 'Bakery and café display cases fight constant condensation in humid weather. Door gaskets and glass heaters wear faster, and a fogged case costs sales.',
    },
    nearby: ['miami', 'doral', 'aventura'],
  },
  {
    slug: 'aventura',
    name: 'Aventura',
    county: 'Miami-Dade',
    neighborhoods: ['Aventura Mall area', 'Biscayne Boulevard', 'Sunny Isles Beach', 'North Miami Beach'],
    intro:
      'Aventura’s restaurants cluster around Aventura Mall and the Biscayne Boulevard corridor, with high-volume mall dining and condo-tower kitchens close by.',
    note: {
      title: 'Shopping-center tenants',
      body: 'Mall and shopping-center tenants often have rooftop condensing units managed by a property team. Coordinating roof access ahead of time speeds up repairs.',
    },
    nearby: ['miami-beach', 'hollywood', 'miami'],
  },
  {
    slug: 'fort-lauderdale',
    name: 'Fort Lauderdale',
    county: 'Broward',
    neighborhoods: ['Las Olas Boulevard', 'Flagler Village', 'Victoria Park', 'Fort Lauderdale Beach', '17th Street'],
    intro:
      'Fort Lauderdale’s dining runs along Las Olas Boulevard, through Flagler Village and out to the beach, with hotel kitchens, waterfront bars and a busy marina scene.',
    note: {
      title: 'Waterfront equipment',
      body: 'Beachfront and waterfront locations see the same salt-air corrosion as Miami Beach. Condensing units near the water need regular coil checks.',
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
    nearby: ['fort-lauderdale', 'aventura', 'pompano-beach'],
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
  ...baseCities.filter((c) => c.county !== 'Palm Beach'),
  ...[...baseCities.filter((c) => c.county === 'Palm Beach'), ...palmBeachCities].sort(
    (a, b) => PALM_BEACH_ORDER.indexOf(a.slug) - PALM_BEACH_ORDER.indexOf(b.slug),
  ),
].map((c) => ({ ...c, details: c.details ?? cityDetails[c.slug] }));

export const counties: readonly County[] = ['Miami-Dade', 'Broward', 'Palm Beach'] as const;

export const cityBySlug = (slug: string) => cities.find((c) => c.slug === slug);
export const citiesInCounty = (county: string) => cities.filter((c) => c.county === county);
