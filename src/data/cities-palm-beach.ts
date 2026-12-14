import type { City, CityDetail } from './types';

/** Palm Beach County cities added from the older Palm Beach site. */
export const palmBeachCities: City[] = [
  {
    slug: 'boynton-beach',
    name: 'Boynton Beach',
    county: 'Palm Beach',
    neighborhoods: ['Boynton Inlet', 'Boynton Harbor Marina', 'Ocean Avenue', 'Federal Highway', 'Congress Avenue'],
    intro:
      'Boynton Beach is a working restaurant town: seafood houses by the inlet, brewery taprooms, and diners and family restaurants on Congress Avenue and Federal Highway that open for breakfast and stay open through dinner. Most are owner-run, and the equipment rarely gets a day off.',
    note: {
      title: 'Salt air near the inlet',
      body: 'Restaurants around the Boynton Inlet and the marina lose condenser coils to salt air faster than kitchens inland. East of Federal Highway, refrigeration and ice machine coils need cleaning more often than the usual schedule.',
    },
    nearby: ['delray-beach', 'lake-worth-beach', 'boca-raton'],
    details: [
      {
        title: 'Seafood walk-ins and dockside equipment',
        body: 'Fresh fish is about the least forgiving product a walk-in can hold. The FDA Food Code calls for cold holding at 41°F or below, and most walk-in coolers are set at 35–38°F to keep a margin. If a seafood walk-in starts creeping up, call it in as an emergency rather than waiting for morning. Patio coolers and ice machines serving the docks wear out even faster than the equipment indoors.',
      },
      {
        title: 'Griddles and ranges that run all day',
        body: 'The diners on Congress Avenue and Federal Highway keep flat-tops and ranges lit from early breakfast to close. On a griddle with more than one thermostat, the zones drift apart over time and one side starts cooking faster than the other. Burner valves stiffen after years of daily use and stop holding a steady low flame. Much of this equipment is older and still well worth repairing.',
      },
      {
        title: 'Brewery and taproom kitchens',
        body: 'Taproom kitchens tend to run a short menu on one fryer and one pizza oven. With no backup, losing either one takes out a big part of the food menu for the night. A fryer that won’t climb back to its set temperature, usually somewhere in the 325–375°F range, or an oven baking unevenly is worth a call before the weekend.',
      },
      {
        title: 'Clear answers on repair costs',
        body: 'Owner-operators here look closely at every repair bill. Before any work starts, the technician explains what failed and what your options are, including when replacing the unit makes more sense than fixing it. Planned maintenance helps too, because it turns surprise breakdowns into visits you can schedule and budget for.',
      },
    ],
  },
  {
    slug: 'jupiter',
    name: 'Jupiter',
    county: 'Palm Beach',
    neighborhoods: ['Harbourside Place', 'Jupiter Inlet', 'Jupiter Riverwalk', 'A1A', 'Abacoa', 'Alton', 'Donald Ross Road'],
    intro:
      'Jupiter’s restaurants split between the water and the inland neighborhoods. Harbourside Place, the Riverwalk and the seafood houses along the inlet and A1A face the water, while Abacoa, Alton and the Donald Ross Road area serve the residential side of town.',
    note: {
      title: 'Waterfront decks and outdoor coolers',
      body: 'Deck bars and outdoor coolers near the inlet sit in salt spray and full sun. Condensers corrode quickly, and beer boxes and back-bar coolers exposed to the weather need their coils and door gaskets checked more often than indoor units.',
    },
    nearby: ['palm-beach-gardens', 'hobe-sound', 'stuart'],
    details: [
      {
        title: 'Seafood houses and dockside ice',
        body: 'Dockside service and seafood displays use ice fast, so an ice machine that slows down becomes a same-day problem. When the walk-in has the day’s catch inside, it needs attention the moment its temperature begins to climb. When you call, say what’s in the walk-in and what the thermometer reads so the visit can be planned around it.',
      },
      {
        title: 'Abacoa and spring training',
        body: 'Spring training packs Abacoa’s town center and the area around the ballpark each February and March. Nearby kitchens run flat out for weeks, and a fryer or walk-in that quits during a run of home games costs real sales. Having fryers, ice machines and refrigeration checked in January, before the games start, catches worn parts early.',
      },
      {
        title: 'Newer kitchens in Alton and along Donald Ross Road',
        body: 'The newer restaurants in Alton and along Donald Ross Road tend to have equipment with electronic controls, touch panels and programmable cooking modes. Diagnosing these units starts with reading the fault codes and testing sensors and boards before any parts are replaced.',
      },
      {
        title: 'Espresso for the brunch crowd',
        body: 'Waterfront brunch is a big part of a Jupiter weekend, and most of it runs through an espresso machine. Café machines and hotel breakfast bars that lose steam or drop below about 9 bar of brew pressure are worth fixing before Sunday service, not after. Scale from hard water builds up in boilers and group heads, so regular descaling and good water filtration keep the machine steady.',
      },
    ],
  },
  {
    slug: 'lake-worth-beach',
    name: 'Lake Worth Beach',
    county: 'Palm Beach',
    neighborhoods: ['Lake Avenue', 'Lucerne Avenue', 'Downtown Lake Worth Beach', 'Lantana', 'Palm Springs', 'Greenacres'],
    intro:
      'Lake Worth Beach has the most independent restaurant scene in the county. The blocks along Lake and Lucerne Avenues are lined with owner-run cafés, bars with serious kitchens, taquerias and Guatemalan and Central American restaurants, and most of them work on tight budgets.',
    note: {
      title: 'Old buildings, older wiring and gas lines',
      body: 'Many kitchens downtown sit in some of the oldest commercial buildings in the county. Undersized electrical panels and aging gas piping can cause problems that look like a failed part, so the supply side gets checked along with the equipment.',
    },
    nearby: ['boynton-beach', 'west-palm-beach', 'wellington'],
    details: [
      {
        title: 'Older equipment worth keeping',
        body: 'Plenty of the equipment on the Avenues has passed through several owners: ranges that are decades old, mixers older than the cooks using them, reach-ins that predate the current lease. Older commercial equipment was generally built to be taken apart and serviced, and parts for many of these units are still easy to find. When a machine really is at the end, the technician will tell you that too, before you spend money on it.',
      },
      {
        title: 'Repair or replace, on a tight budget',
        body: 'When every dollar is watched, the repair-or-replace decision matters. Before work starts, the technician explains what failed and the repair options, so you can weigh fixing the unit against buying new or refurbished equipment. With the kind of equipment in these kitchens, repair is often the better value.',
      },
      {
        title: 'Café espresso on Lake Avenue',
        body: 'The cafés along Lake Avenue depend on their espresso machines, and a pressure problem early on a Saturday hits the busiest stretch of their week. Older two-group machines and newer programmable ones both need regular descaling, gasket and screen changes, and a check that brew pressure sits near 9 bar.',
      },
    ],
  },
  {
    slug: 'palm-beach-gardens',
    name: 'Palm Beach Gardens',
    county: 'Palm Beach',
    neighborhoods: ['PGA Boulevard', 'Downtown at the Gardens', 'Legacy Place', 'The Gardens Mall', 'PGA National'],
    intro:
      'Palm Beach Gardens dining centers on PGA Boulevard, with its restaurant row, lifestyle centers such as Legacy Place and Downtown at the Gardens, and the dining at The Gardens Mall. Resort and club kitchens around PGA National add banquet operations and several outlets under one roof, often run to corporate standards.',
    note: {
      title: 'Service access at lifestyle centers',
      body: 'Restaurants in lifestyle centers like Legacy Place, Downtown at the Gardens and the mall often need loading-dock access, a security check-in or a freight elevator for any service visit. Sharing the center’s rules for contractors when you call helps the technician reach your equipment sooner.',
    },
    nearby: ['jupiter', 'west-palm-beach', 'wellington'],
    details: [
      {
        title: 'Resort and club equipment',
        body: 'A single resort or club property may hold as much equipment as ten or twelve independent restaurants combined, from banquet ranges and combi ovens to steamers, several walk-ins and an espresso machine in each outlet. At that size, a maintenance plan with a service history for each unit keeps breakdowns rare and inspection records in order. It also catches early warnings, like a blower motor bearing running warm, before they become a failure during a member event.',
      },
      {
        title: 'Coffee programs and hard water',
        body: 'Brunch and coffee drive the mornings along PGA Boulevard, and the espresso machines behind them are precise equipment with narrow water passages. Hard water leaves scale in boilers and group heads, which shows up as unstable temperature and pressure. Water filtration and scheduled descaling are worth planning for any coffee program in the Gardens.',
      },
      {
        title: 'Getting ready for golf season',
        body: 'Tournament weeks, charity galas and member events all land in the winter months, so kitchens across the Gardens hit their busiest stretch at the same time. Weak equipment tends to fail during exactly those weeks. Booking calibration, descaling and coil cleaning in the fall means going into the season on equipment that’s already been checked.',
      },
    ],
  },
  {
    slug: 'wellington',
    name: 'Wellington',
    county: 'Palm Beach',
    neighborhoods: ['Equestrian showgrounds', 'Wellington Green', 'Forest Hill Boulevard', 'US 441 corridor', 'Royal Palm Beach', 'Greenacres'],
    intro:
      'Wellington’s restaurant year is built around the equestrian season. From January to April, the Winter Equestrian Festival draws a large crowd to the showgrounds, and caterers, hospitality operations and restaurants out to Wellington Green all run at full capacity. The rest of the year it’s a family-dining town.',
    note: {
      title: 'Mobile and temporary refrigeration',
      body: 'During show season, caterers hold product in mobile coolers, tents and temporary setups in the Florida sun. That equipment works far harder than it was designed to, so give condensers clear airflow and shade where you can, and check holding temperatures often.',
    },
    nearby: ['west-palm-beach', 'lake-worth-beach', 'boynton-beach'],
    details: [
      {
        title: 'Event and catering kitchens',
        body: 'Show-season catering often means banquet volume prepped in kitchens sized for less, with mixers and ovens handling far bigger batches than they do in the off-season. A refrigeration failure with food staged for hundreds of guests is exactly what 24/7 emergency service is for. The permanent kitchens and the catering equipment behind the events both get serviced.',
      },
      {
        title: 'Book maintenance in November and December',
        body: 'If most of your revenue comes between January and April, schedule preventative maintenance before then. A fall visit covers coil cleaning, thermostat calibration, door gaskets, ice machine descaling and fryer checks. It’s how you avoid finding a failing thermopile on a busy February weekend.',
      },
      {
        title: 'Year-round neighborhood kitchens',
        body: 'Outside the season, the restaurants around Wellington Green and along Forest Hill Boulevard and US 441 serve a steady local crowd. Pizzerias here often bake in deck ovens, alongside breakfast spots and family restaurants that stay open all year. They get the same 24/7 service as the busiest kitchens at the showgrounds.',
      },
      {
        title: 'The western communities',
        body: 'Wellington and the neighboring Royal Palm Beach and Greenacres corridors along Southern Boulevard are covered the same way as the coastal cities. Most emergency calls get same-day service, usually within hours.',
      },
    ],
  },
];

/** Extra local sections for the Palm Beach County cities already in cities.ts. */
export const cityDetails: Record<string, CityDetail[]> = {
  'boca-raton': [
    {
      title: 'A season that doubles the load',
      body: 'From Thanksgiving through Easter, covers in Boca roughly double, and every unit runs hardest in the months you can least afford to lose it. Equipment that struggled quietly through a slow September often gives out in January.',
    },
    {
      title: 'Full equipment lists downtown and on the beach',
      body: 'Dining rooms around Mizner Park and Royal Palm Place tend to run a full inventory: espresso programs, combi ovens, wine refrigeration and high-temperature dish machines. In a fine-dining room, a dish machine that isn’t reaching a 180°F final rinse can’t wait until tomorrow. The beach resorts add breakfast lines and banquet kitchens expected to run without a break, and the restaurant rows along Federal Highway stay busy year-round.',
    },
    {
      title: 'Pre-season maintenance in October and November',
      body: 'A walk-in running a degree or two warm in October can become a product-loss emergency by February. A combi oven that skipped its fall descaling tends to act up in the middle of a holiday rush. Booking coil cleaning, calibration, descaling and gasket replacement before the season means running the busy months on equipment that’s been checked.',
    },
    {
      title: 'Nights, weekends and holidays',
      body: 'Season traffic makes exact arrival times hard to promise on a Friday evening. What doesn’t change is that a technician picks up the phone around the clock, every day of the year, and most emergency calls get same-day service, usually within hours. Nights, weekends and holidays are covered too, the busiest holidays included.',
    },
  ],
  'delray-beach': [
    {
      title: 'Small kitchens with no backup',
      body: 'Behind Atlantic Avenue’s dining rooms sit some of the tightest kitchens in the county, and most have no second unit to fall back on. When the only fryer loses its pilot or the bar’s ice machine stops mid-shift, whole parts of the menu disappear until it’s fixed. There’s also no room for a temporary walk-in, so a walk-in warming up with the weekend’s proteins inside needs a call right away.',
    },
    {
      title: 'Pizza ovens, pasta cookers and espresso',
      body: 'The Italian restaurants along the Avenue rely on high-heat pizza ovens and pasta cookers. That’s specialty equipment, and it needs a technician who knows it. Cafés and brunch spots in Pineapple Grove depend on their espresso machines for much of their margin. Beach bars near the ocean deal with salt air on their condensers all year.',
    },
    {
      title: 'Service from the alley',
      body: 'On Atlantic Avenue, service calls come in through the alley and the back door, not past the host stand. In season, the easiest window for planned work is usually mid-afternoon, roughly 2–5 PM, or after close. When you call, tell us where to park and which door to use.',
    },
    {
      title: 'Maintenance before the big weekends',
      body: 'A busy Friday on the Avenue brings in far more than a service call costs. A preventative maintenance visit in the fall can catch a weak thermopile or a dirty condenser before the Delray Affair and peak season arrive.',
    },
  ],
  'west-palm-beach': [
    {
      title: 'Late-night bar kitchens on Clematis',
      body: 'Bars on Clematis Street serve food past midnight, and the fryer and ice machine rarely get a rest. When one fails on a Friday, the repair often happens after close, which is why emergency service here runs around the clock. A technician, not an answering service, picks up every call, every day of the year.',
    },
    {
      title: 'Market stalls and hotel banquet kitchens',
      body: 'Vendors at Grandview Public Market cook in small stalls with no spare equipment, so one dead fryer ends that vendor’s day. The hotels near the convention center run banquet calendars where a walk-in failing midweek puts a weekend wedding or conference at risk. Rosemary Square’s dining rooms add combi ovens, espresso machines and wine refrigeration that need to work properly, not just run.',
    },
    {
      title: 'Downtown access and parking',
      body: 'Downtown service means loading zones, valet lanes, alleys and street closures on event nights. Let us know whether your kitchen loads from the street, such as off Banyan Boulevard, or from the alley, and where a technician can park. Minutes saved getting in matter when a walk-in is warming.',
    },
    {
      title: 'Busy nights on the event calendar',
      body: 'Kravis Center performances, waterfront festivals and SunFest week create nights when every kitchen downtown is full at once. Scheduling an equipment check a week or two before your busiest dates is the surest way to avoid a breakdown in the middle of one. Older equipment in Northwood Village’s independent kitchens benefits from the same timing.',
    },
  ],
};
