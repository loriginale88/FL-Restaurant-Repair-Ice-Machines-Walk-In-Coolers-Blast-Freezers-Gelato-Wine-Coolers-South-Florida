/**
 * Content for the wine cooler sales page (/wine-coolers/).
 *
 * Owner rules for this page: Infrico and Enofrigo are named in page text only (no logos, and nothing
 * in structured data or FAQ text, which feeds the FAQPage markup). Quote-only: no prices, model
 * numbers, specs or warranty terms until the owner supplies sourced ones. No "authorized dealer"
 * wording until the owner confirms it. Brand descriptions are limited to what each maker publishes
 * (country, glass-door display cabinets, sizes, zones).
 */
import { business } from './business';

export const winePage = {
  path: '/wine-coolers/',
  title: 'Commercial Wine Coolers for Sale | Restaurant Repair USA',
  description:
    'Commercial wine coolers for South Florida restaurants, hotels and clubs: Infrico and Enofrigo, with installation and service. Call (866) 627-7889.',
  h1: 'Commercial wine coolers for restaurants, hotels and clubs',
  lede:
    'A wine cooler in a restaurant works harder than one at home: constant door openings, South Florida heat and bottles that have to be ready to pour. We sell Infrico and Enofrigo commercial wine coolers across Broward, Palm Beach and Martin counties, and the technicians who repair wine coolers every week can install and service them.',
  heroPoints: [
    'Infrico and Enofrigo',
    'Installation by our technicians',
    '24/7 emergency service',
    'Licensed, Manufacturer Certified & Insured',
    'Se habla español',
  ],

  brands: [
    {
      name: 'Infrico',
      headline: 'Vintage-style, wood-clad glass-door coolers',
      text: 'Spain-based Infrico builds commercial refrigeration for foodservice. Its wine coolers pair a glass door and an LED-lit interior with a solid wood-clad exterior in a vintage style, made to show the list in the dining room.',
      points: [
        'Vintage-style cabinets with glass doors',
        'One- and two-section sizes',
        'Single-zone and dual-zone models',
      ],
    },
    {
      name: 'Enofrigo',
      headline: 'Italian wine display cabinets',
      text: 'Enofrigo is an Italian refrigeration maker that has built wine refrigeration since 1978. Its cabinets put the bottle on show, with glass doors, interior LED lighting and a clean, modern look for a dining room, a hotel lobby or a wine bar.',
      points: [
        'Five ranges, from single cabinets to wine rooms',
        'Glass-door display cabinets with LED lighting',
        'Italian manufacturer',
      ],
    },
  ],
  brandNote:
    'Models, sizes, finishes and availability vary. Call or send the form and we’ll match what fits your space and your bottle count.',

  /**
   * Enofrigo ranges. Images are product and room photos from Enofrigo's own catalog (Wine Line,
   * collection 22/23), supplied by the owner; descriptions paraphrase that catalog. The catalog is
   * a price list: prices, model codes and terms stay off the site (quote-only).
   */
  enofrigo: {
    heading: 'Enofrigo wine cabinet ranges',
    intro:
      'Five ranges cover everything from one cabinet beside the host stand to a full wine room. Tell us your bottle count and the space, and we’ll match the range and the finish.',
    banner: {
      src: '/img/wine/enofrigo-restaurant-bar.webp',
      w: 1600,
      h: 1073,
      alt: 'Two glass-door wine display cabinets set into a dark shelving wall beside the bar in a brick-walled restaurant lounge',
    },
    ranges: [
      {
        name: 'Wine Library',
        src: '/img/wine/enofrigo-wine-library.webp',
        w: 899,
        h: 760,
        alt: 'Enofrigo Wine Library multi-door glass wine display cabinets in stainless steel and black',
        text: 'Modular glass-door cabinets that stand in the middle of a room, along a wall or built in. Two heights, two- or three-door models, and a temperature range from 39°F to 68°F that’s set door by door.',
      },
      {
        name: 'Miami',
        src: '/img/wine/enofrigo-miami.webp',
        w: 608,
        h: 760,
        alt: 'Enofrigo Miami upright stainless steel wine display cabinet with a glass door',
        text: 'Compact upright display cabinets that install side by side into one continuous display. Bottles lie on shelves, tubes or pull-out wood drawers, or a mix of them.',
      },
      {
        name: 'Enogalax',
        src: '/img/wine/enofrigo-enogalax.webp',
        w: 1000,
        h: 662,
        alt: 'Three Enofrigo Enogalax modular wine cabinets in different widths',
        text: 'A modular system developed with a designer, from a single cabinet to a complete wine room. Displays can be single- or double-sided, with an on-board or remote refrigeration unit and a choice of finishes.',
      },
      {
        name: 'i.Am',
        src: '/img/wine/enofrigo-iam.webp',
        w: 376,
        h: 760,
        alt: 'Enofrigo i.Am black wine display cabinet with a glass door',
        text: 'High-capacity display cabinets, made in Italy, in large and narrow formats that hold up to 260 Bordeaux bottles. A Dual Vent version holds two temperatures in one cabinet, so whites and reds share the display.',
      },
      {
        name: 'i.Am Wine Cellar',
        src: '/img/wine/enofrigo-iam-wine-cellar.webp',
        w: 1100,
        h: 738,
        alt: 'Enofrigo i.Am Wine Cellar cabinet with a dark glass door in a wine cellar room with wooden racks',
        text: 'Made for ageing wine in the bottle: a dark glass door, a humidification system, diffused LED lighting and optional wood drawers inside.',
      },
    ],
    note: 'Models, finishes and availability vary, and we don’t post prices because they depend on the model and configuration. Photos are from Enofrigo’s catalog.',
  },

  choose: [
    {
      title: 'How many bottles',
      body: 'Count what you pour in a typical week, add a reserve for your best sellers and leave room to grow. Capacity on a spec sheet assumes standard bottles; magnums and wide-shouldered bottles take more room.',
    },
    {
      title: 'Single or dual zone',
      body: 'A single-zone cooler holds one temperature. A dual-zone cabinet holds reds and whites at different temperatures, which helps when both are poured by the glass.',
    },
    {
      title: 'Glass or solid door',
      body: 'A glass door puts the list on show in the dining room. A solid door blocks more light and holds temperature more steadily. Either way, keep the cooler out of direct sun.',
    },
    {
      title: 'Heat, clearance and airflow',
      body: 'South Florida rooms run warm, and a cooler squeezed into a tight alcove can’t shed heat. Leave the clearance the maker specifies around the cabinet and keep the vents and condenser clear.',
    },
    {
      title: 'Where it sits',
      body: 'Pick a level floor, a spot away from kitchen heat and sunlit glass, and somewhere door traffic won’t jostle the bottles all night.',
    },
    {
      title: 'Replacing an old unit',
      body: 'Bring the make, model and size of the cooler you have. We’ll match the opening and tell you whether the old one is worth repairing instead.',
    },
  ],

  steps: [
    {
      title: 'Tell us how you serve wine',
      body: 'Bottle count, single or dual zone, glass or solid door, and where the cooler will sit.',
    },
    {
      title: 'We confirm models and availability',
      body: 'We match your needs to the Infrico or Enofrigo models that fit and send you a quote.',
    },
    {
      title: 'We install it',
      body: 'Our technicians install it level and with the clearance the maker specifies.',
    },
    {
      title: 'We keep it running',
      body: 'Repairs on any brand and maintenance plans quoted for your equipment, with 24/7 emergency service.',
    },
  ],

  faqs: [
    {
      q: 'Do I need a commercial wine cooler, or will a home unit do?',
      a: 'A commercial cooler is built for constant door openings, long running hours and warm rooms. Home-grade units are built for light use and can wear out quickly in a restaurant, and some warranties exclude commercial use, so read the terms before you buy.',
    },
    {
      q: 'Should I choose a single-zone or dual-zone wine cooler?',
      a: 'Single zone is the simplest and holds one temperature. Dual zone lets you hold reds and whites at different temperatures, which suits a list poured by the glass. Around 55°F (13°C) is the standard for storage; serving temperatures differ by wine.',
    },
    {
      q: 'How many bottles should I plan for?',
      a: 'Start with what you pour in a typical week, add a reserve for your best sellers and leave room to grow. Tell us the number when you request a quote and we’ll help you size it.',
    },
    {
      q: 'Do you service wine coolers you didn’t sell?',
      a: 'Yes. We repair commercial wine coolers of any brand, including ones we didn’t sell, with 24/7 emergency service.',
    },
    {
      q: 'Can you install it and keep it maintained?',
      a: 'We install commercial equipment, and our Quarterly and Monthly maintenance plans are quoted for your equipment once we know what you run. Ask for both when you request your quote.',
    },
    {
      q: 'How do I get a price?',
      a: `Call ${business.phoneDisplay} or send the quote form. Models, finishes and availability change, so we quote for your space and bottle count instead of posting prices.`,
    },
  ],
};
