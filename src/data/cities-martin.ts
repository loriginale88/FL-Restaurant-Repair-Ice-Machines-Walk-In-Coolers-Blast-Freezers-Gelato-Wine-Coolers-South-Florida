import type { City } from './types';

/** Martin County, north to south along the coast, then inland. */
export const martinCities: City[] = [
  {
    slug: 'stuart',
    name: 'Stuart',
    county: 'Martin',
    neighborhoods: ['Downtown Stuart', 'Osceola Street', 'Flagler Avenue', 'Colorado Avenue', 'Sewall’s Point', 'Port Salerno', 'Hutchinson Island'],
    intro:
      'Stuart’s restaurants cluster downtown along Osceola Street and Flagler Avenue by the St. Lucie River, with marina bars, Port Salerno seafood spots and beach service out on Hutchinson Island.',
    note: {
      title: 'River, marina and ocean air',
      body: 'Kitchens on the riverfront, at the marinas and on the island breathe damp, salty air all year. Condenser coils and outdoor condensing units corrode faster here, so coil cleaning and inspection belong on a regular schedule.',
    },
    nearby: ['jensen-beach', 'palm-city', 'hobe-sound'],
    details: [
      {
        title: 'Downtown dining in older buildings',
        body: 'Many downtown kitchens work out of older storefronts where ice machines and reach-ins are squeezed into tight spaces with little ventilation. Equipment that runs hot all day wears out early; sometimes the fix is airflow or relocating a condenser, not another part.',
      },
      {
        title: 'Season makes the difference',
        body: 'Winter brings the busiest months, when walk-ins stay full and fryers and ovens run from lunch through late dinner. A maintenance visit before season starts is the cheapest way to avoid a breakdown at the worst possible time.',
      },
      {
        title: 'Waterfront bars and ice',
        body: 'Open-air bars by the water go through ice quickly and put their machines in some of the hottest spots on the property. Scale and dirty condensers are the usual reasons production falls short on a busy weekend.',
      },
    ],
  },
  {
    slug: 'jensen-beach',
    name: 'Jensen Beach',
    county: 'Martin',
    neighborhoods: ['Downtown Jensen Beach', 'Jensen Beach Boulevard', 'Indian River Drive', 'Jensen Beach Causeway', 'Hutchinson Island'],
    intro:
      'Jensen Beach’s small downtown and the restaurants along Indian River Drive and the causeway lean on patios, live music and waterfront views, which means busy bars and long nights for the equipment.',
    note: {
      title: 'Patios, open doors and humidity',
      body: 'Patio service keeps doors open and lets humid air into the building. Reach-ins, walk-ins and ice machines near the front of house work harder than their ratings assume, and door gaskets and defrost systems take the strain.',
    },
    nearby: ['stuart', 'palm-city'],
    details: [
      {
        title: 'Bars that run on ice',
        body: 'Waterfront bars and live-music nights can empty an ice bin faster than the machine refills it. If the bin is never full, it’s worth checking whether the machine is making its rated production or simply undersized for the peak.',
      },
      {
        title: 'Causeway and island locations',
        body: 'Restaurants out toward the causeway and Hutchinson Island sit in salt air. Outdoor condensing units and rooftop equipment there need regular coil cleaning and inspection to keep corrosion from shortening their life.',
      },
    ],
  },
  {
    slug: 'palm-city',
    name: 'Palm City',
    county: 'Martin',
    neighborhoods: ['Martin Downs', 'Mapp Road', 'Martin Highway', 'Palm City Farms'],
    intro:
      'Across the St. Lucie River from Stuart, Palm City’s restaurants sit mostly in shopping plazas along Martin Downs Boulevard and Mapp Road, alongside club and community kitchens.',
    note: {
      title: 'Plaza kitchens and rooftop units',
      body: 'In shopping plazas, condensing units and exhaust fans often share a hot, flat roof. A rooftop condenser packed with debris or baking in full sun is one of the most common reasons a walk-in or reach-in can’t keep up in summer.',
    },
    nearby: ['stuart', 'jensen-beach'],
    details: [
      {
        title: 'Club and banquet kitchens',
        body: 'Club kitchens run several walk-ins, ice machines and ovens for events and seasonal dining. Planned maintenance across all of them, timed before the busy months, prevents failures on the nights that matter most.',
      },
      {
        title: 'Family restaurants and takeout',
        body: 'Pizza, takeout and family restaurants depend on one fryer, one oven and one walk-in getting through every dinner rush. When one goes down, same-day service for most emergency calls keeps the night from being lost.',
      },
    ],
  },
  {
    slug: 'hobe-sound',
    name: 'Hobe Sound',
    county: 'Martin',
    neighborhoods: ['Bridge Road', 'Dixie Highway', 'Jupiter Island', 'Hobe Sound Beach'],
    intro:
      'Hobe Sound’s restaurants line Bridge Road and Dixie Highway, with club kitchens nearby on Jupiter Island and a strong winter season that fills tables for months.',
    note: {
      title: 'Small kitchens, big season',
      body: 'Smaller kitchens often rely on a single walk-in and one ice machine with no backup. A tune-up before season and a quick look at condenser coils and door gaskets cost far less than a failure in February.',
    },
    nearby: ['stuart', 'jupiter'],
    details: [
      {
        title: 'Coastal air',
        body: 'Being close to the Intracoastal and the beach means salt in the air. Outdoor units and condenser coils need regular cleaning and inspection here, the same as anywhere on the water.',
      },
      {
        title: 'Clubs and private dining',
        body: 'Club and private dining kitchens run full refrigeration lines and cooking equipment through the season and then slow down in summer. The quiet months are the right time for deeper maintenance and any planned replacements.',
      },
    ],
  },
];
