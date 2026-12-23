import type { Service, ServiceCategory } from './types';
import { servicesExtra1 } from './services-extra-1';
import { servicesExtra2 } from './services-extra-2';

export type { Service, ServiceCategory, IconName } from './types';

/** The original five refrigeration services. */
const core: Service[] = [
  {
    slug: 'ice-machine-repair',
    name: 'Commercial Ice Machine Repair',
    short: 'Ice machines',
    icon: 'ice',
    category: 'refrigeration',
    serviceType: 'Commercial ice machine repair',
    title: 'Ice Machine Repair South Florida | Restaurant Repair USA',
    description:
      'Ice machine repair for restaurants, bars and hotels in Broward, Palm Beach and Martin: low output, cloudy ice, harvest faults, leaks. Call (866) 627-7889.',
    h1: 'Commercial ice machine repair for South Florida restaurants',
    card: 'Low production, cloudy or soft cubes, harvest failures, leaks and slime. Modular, undercounter, nugget and flake units.',
    intro: [
      'When the ice machine stops, the bar slows down, drinks get watered down and the line backs up. We repair modular, undercounter and countertop ice machines, plus nugget and flake ice units, for restaurants, bars, hotels and cafeterias across Broward, Palm Beach and Martin counties.',
      'South Florida is hard on ice machines. Kitchen heat makes the condenser work harder, and the region’s mineral-heavy water leaves scale on the evaporator. A large share of ice machine failures here trace back to one of those two things.',
    ],
    problems: [
      {
        title: 'Making less ice than it should',
        body: 'A dirty condenser, scale on the evaporator, a clogged water filter or low refrigerant can all cut production. So can a hot install spot with no airflow. Comparing actual output to the unit’s rated output shows whether it’s a repair problem or a sizing problem.',
      },
      {
        title: 'Cubes are small, cloudy, hollow or soft',
        body: 'Usually a water issue: low supply pressure, a failing inlet valve, scale in the distribution tube or a filter that’s overdue. Cloudy ice can also point to high mineral content in the incoming water.',
      },
      {
        title: 'Not harvesting, or ice freezing into a block',
        body: 'When cubes won’t release, the cause is often the hot gas valve, a harvest assist, a failed thermistor or a bin control that isn’t reading. A machine left freezing into a block can damage its own evaporator.',
      },
      {
        title: 'Water leaking onto the floor',
        body: 'Clogged or poorly sloped drain lines, a stuck float or inlet valve, or a cracked water trough. Standing water behind a bar is a slip hazard, so it’s worth fixing quickly.',
      },
      {
        title: 'Slime, mold or off-tasting ice',
        body: 'Ice is food under the food code, and the machine’s water system needs regular cleaning and sanitizing. Slime comes back fast in warm, humid rooms and in kitchens with yeast in the air.',
      },
      {
        title: 'Tripping the breaker or not turning on',
        body: 'Electrical faults, a failing compressor start component or a bad control board. The circuit, the controls and the compressor are checked before any parts are swapped.',
      },
    ],
    checks: [
      'Confirm the symptom and read error codes or diagnostic lights',
      'Check the condenser, fan motor and airflow around the machine',
      'Inspect the water supply, filter, inlet valve and drain lines',
      'Check refrigerant pressures and the harvest cycle',
      'Inspect the evaporator for scale and the bin for sanitation issues',
      'Explain what failed and the repair options before work starts',
    ],
    care: [
      'Keep the air intake clear and leave the clearance the manufacturer specifies.',
      'Change water filters on schedule; many are rated for about six months.',
      'Clean and sanitize the machine at least as often as the manual calls for.',
      'Keep air-cooled condenser coils clean, especially near fryers and grills.',
      'Use a dedicated ice scoop and store it outside the bin.',
    ],
    faqs: [
      {
        q: 'How often should a commercial ice machine be cleaned?',
        a: 'Most manufacturers call for a full cleaning and sanitizing at least every six months. Hot kitchens, heavy use and spaces with yeast in the air, such as bakeries and breweries, often need it every three months. Your unit’s manual lists its exact interval.',
      },
      {
        q: 'Why does my ice machine make less ice in summer?',
        a: 'Ice production drops as air and water temperatures rise. A machine in a hot kitchen or an unventilated back room can make noticeably less than its rated output. Better airflow, a remote condenser or a larger machine can help.',
      },
      {
        q: 'Is it worth repairing an older ice machine?',
        a: 'It depends on what failed. Valves, sensors, pumps and fan motors are usually worth replacing. A failed compressor or leaking evaporator on an older machine can approach the price of a new unit, so it’s worth pricing both before deciding.',
      },
    ],
  },
  {
    slug: 'walk-in-cooler-repair',
    name: 'Walk-In Cooler & Freezer Repair',
    short: 'Walk-in coolers & freezers',
    icon: 'walkin',
    category: 'refrigeration',
    serviceType: 'Walk-in cooler and freezer repair',
    title: 'Walk-In Cooler & Freezer Repair | Restaurant Repair USA',
    description:
      'Walk-in cooler and freezer repair in Broward, Palm Beach and Martin: not holding temperature, iced coils, door and drain problems. Call (866) 627-7889.',
    h1: 'Walk-in cooler and freezer repair across South Florida',
    card: 'Not holding temperature, iced evaporator coils, short-cycling, door seals, drain lines and condensing units.',
    intro: [
      'A walk-in that won’t hold temperature puts your whole inventory at risk. The food code Florida enforces requires cold-held food at 41°F or below, and an inspector or a spoiled delivery will find the problem fast. We repair walk-in coolers and freezers, their condensing units and evaporators, and the doors and panels that keep the cold in.',
      'In South Florida, humidity is the walk-in’s biggest enemy. Every time the door opens, warm, wet air rushes in and ends up as frost on the coil or water on the floor. Outdoor condensing units also take a beating from heat, rain and, near the coast, salt air.',
    ],
    problems: [
      {
        title: 'Not holding temperature',
        body: 'Common causes are a dirty condenser coil, a failing condenser fan, low refrigerant, worn door gaskets, a defrost system stuck in defrost, or a failing compressor or contactor.',
      },
      {
        title: 'Ice building up on the evaporator coil',
        body: 'Usually a defrost heater, termination thermostat or defrost timer failure, made worse by doors left open or gaskets letting humid air in. An iced coil can’t move air, so the box warms up even as the coil freezes solid.',
      },
      {
        title: 'Water or ice on the floor',
        body: 'A clogged drain line, or in a freezer a drain line heater that has failed and let the line freeze. Damaged panels and failed door heaters can also let condensation collect.',
      },
      {
        title: 'Door won’t seal, sweats or freezes shut',
        body: 'Torn gaskets, sagging hinges, a weak closer or a failed perimeter heater in a freezer door frame. Strip curtains that are torn or missing make every door opening cost more.',
      },
      {
        title: 'Compressor short-cycling or running nonstop',
        body: 'Low refrigerant charge, dirty coils, a failing thermostat or pressure control, a failed fan, or equipment that’s undersized for the box and the load.',
      },
      {
        title: 'Loud fans or a noisy condensing unit',
        body: 'Worn fan motor bearings, loose or damaged fan blades, or a compressor that’s starting to fail. Noise is often the first warning before a breakdown.',
      },
    ],
    checks: [
      'Log the box temperature and compare it to the setpoint',
      'Check the condensing unit: coil, fans, contactor and compressor amps',
      'Check refrigerant pressures, superheat and subcooling',
      'Inspect the evaporator, defrost system and drain line',
      'Inspect door gaskets, hinges, closers and heaters',
      'Look for panel damage and air leaks around the box',
    ],
    care: [
      'Keep the condenser coil clean; units near the coast need it more often.',
      'Check door gaskets monthly for tears, gaps and flattening.',
      'Leave space in front of evaporator fans; don’t stack product against them.',
      'Keep doors closed and replace torn strip curtains.',
      'Keep a temperature log. A slow upward drift is the earliest warning.',
    ],
    faqs: [
      {
        q: 'What temperature should a walk-in cooler be?',
        a: 'Cold-held food must stay at 41°F or below under the FDA Food Code, which Florida enforces. Many kitchens set coolers between 35°F and 38°F for margin. Walk-in freezers typically run at 0°F or below.',
      },
      {
        q: 'Why is there ice on my walk-in freezer coil?',
        a: 'Frost that builds up and never clears usually means the defrost system isn’t completing: a failed heater, termination thermostat or timer. Humid air from open doors or bad gaskets speeds it up. Don’t chip ice off the coil: it’s easy to puncture a tube. A manual defrost and a repair to the defrost system are the safe fix.',
      },
      {
        q: 'My walk-in is warm right now. What should I do?',
        a: 'Keep the door closed. Check that the condensing unit is running and its breaker hasn’t tripped. Move the most temperature-sensitive product to another unit or onto ice if you can, and note the box temperature and time for your food safety records. Then call for service.',
      },
    ],
  },
  {
    slug: 'blast-freezer-repair',
    name: 'Blast Freezer & Blast Chiller Repair',
    short: 'Blast freezers & chillers',
    icon: 'blast',
    category: 'refrigeration',
    serviceType: 'Blast freezer and blast chiller repair',
    title: 'Blast Freezer & Blast Chiller Repair | Restaurant Repair USA',
    description:
      'Blast chiller and freezer repair in Broward, Palm Beach and Martin: long cycles, probe errors, iced cabinets, fan or controller faults. Call (866) 627-7889.',
    h1: 'Blast freezer and blast chiller repair in South Florida',
    card: 'Cycles running long, core probe errors, iced cabinets, fan failures and controller faults on reach-in and roll-in units.',
    intro: [
      'Blast chillers and freezers exist to move food through the danger zone fast. When a cycle runs long or a probe reads wrong, your cooling logs stop meeting code and product quality slips. We troubleshoot and repair reach-in and roll-in blast chillers, shock freezers and the refrigeration systems behind them.',
      'The food code gives cooked food two hours to cool from 135°F to 70°F, and four more to reach 41°F or below. A healthy blast chiller beats that easily. A struggling one can leave you short, often without an obvious alarm.',
    ],
    problems: [
      {
        title: 'Cycles taking longer than they used to',
        body: 'A dirty condenser, low refrigerant, a failing fan motor or a partly iced evaporator all slow pull-down. Overloaded or covered pans can too, so load is checked alongside the equipment.',
      },
      {
        title: 'Core probe errors or wrong readings',
        body: 'A damaged probe cable, a failed probe or a corroded connector. Probe-controlled cycles end at the wrong time when the probe is off, which can leave food warmer than the display says.',
      },
      {
        title: 'Ice building up inside the cabinet',
        body: 'Defrost cycles that don’t complete, worn door gaskets letting humid air in, or a blocked drain. Ice on the evaporator cuts airflow, and airflow is what a blast chiller relies on.',
      },
      {
        title: 'Fans not running or running loud',
        body: 'Evaporator and condenser fan motors work hard in these units. A weak or failed fan shows up first as longer cycles, then as a unit that can’t finish a cycle at all.',
      },
      {
        title: 'Controller errors or won’t start a cycle',
        body: 'Door switches, high-pressure safety trips, failed sensors and control board faults. The controller’s error history usually points to the cause.',
      },
      {
        title: 'Door won’t seal',
        body: 'Torn gaskets, worn hinges and failed door heaters let warm air in and frost build up around the opening.',
      },
    ],
    checks: [
      'Run a test cycle and time it against the unit’s rated performance',
      'Check core probe readings against a calibrated thermometer',
      'Check the condenser, fans and refrigerant pressures',
      'Inspect the evaporator, defrost system and drain',
      'Read the controller’s error and alarm history',
      'Inspect door gaskets, hinges and heaters',
    ],
    care: [
      'Stay within the rated load and use shallow pans where you can.',
      'Leave pans uncovered or loosely covered during the cycle where your food safety plan allows.',
      'Clean and sanitize core probes between uses and store them so the cable isn’t kinked.',
      'Keep the condenser clean and the area around the unit ventilated.',
      'Let defrost cycles run as scheduled.',
    ],
    faqs: [
      {
        q: 'What’s the difference between a blast chiller and a blast freezer?',
        a: 'A blast chiller brings hot food down to refrigerator temperature quickly. A blast (or shock) freezer takes it well below freezing. Many units do both, with separate cycle settings.',
      },
      {
        q: 'How fast should a blast chiller cool food?',
        a: 'It depends on the unit, the load and the pan depth, so start with the manufacturer’s rated cycle time. For code, cooked food must go from 135°F to 70°F within two hours, then to 41°F or below within the next four.',
      },
      {
        q: 'Why does my blast chiller say the probe is faulty?',
        a: 'Most often the probe cable is damaged where it bends at the door, the probe itself has failed, or the connector is corroded. A probe can also read wrong without throwing an error, so it’s worth checking against a calibrated thermometer.',
      },
    ],
  },
  {
    slug: 'gelato-machine-repair',
    name: 'Gelato Machine & Display Case Repair',
    short: 'Gelato machines',
    icon: 'gelato',
    category: 'refrigeration',
    serviceType: 'Gelato batch freezer and gelato display case repair',
    title: 'Gelato Machine Repair South Florida | Restaurant Repair USA',
    description:
      'Gelato batch freezer and display case repair in Broward, Palm Beach and Martin: soft or icy batches, slow batches, seals, condensers. Call (866) 627-7889.',
    h1: 'Gelato machine and display case repair in South Florida',
    card: 'Batch freezers that run long or turn out soft, icy product, plus gelato display cases that drift or fog up.',
    intro: [
      'Gelato depends on tight control. The batch freezer has to churn and freeze at the right rate, and the display case has to hold product in a narrow serving range. When either one drifts, texture is the first thing to go. We repair batch freezers, combination machines and gelato display cases for gelaterias, restaurants and hotels.',
      'Many Italian batch freezers are water-cooled, and warm, mineral-heavy water is hard on those condensers. South Florida humidity also fogs display glass and loads up the case’s refrigeration.',
    ],
    problems: [
      {
        title: 'Batches taking too long or coming out soft',
        body: 'Refrigeration problems, scale or low flow in a water-cooled condenser, worn scraper blades or low refrigerant charge all slow freezing in the cylinder.',
      },
      {
        title: 'Gelato too hard or icy',
        body: 'Slow freezing grows larger ice crystals, and worn blades leave a frozen layer on the cylinder wall. Controller settings and refrigeration that runs too cold also affect the result.',
      },
      {
        title: 'Beater noise or a slipping belt',
        body: 'Worn bearings, a stretched belt, a failing gearbox or a motor that’s struggling. These get worse quickly under a full batch.',
      },
      {
        title: 'Leaking at the door or shaft',
        body: 'Worn door gaskets, O-rings or the beater shaft seal. Leaks waste product and can reach the drive components if they’re ignored.',
      },
      {
        title: 'Display case won’t hold temperature',
        body: 'A dirty condenser, failing fans, defrost problems or low refrigerant. Sun on the case and drafts from air conditioning make it work harder.',
      },
      {
        title: 'Fogged or frosted display glass',
        body: 'Failed glass heaters or anti-condensation fans, worn seals, or humidity overwhelming the case. Customers can’t buy what they can’t see.',
      },
    ],
    checks: [
      'Run a batch and time it',
      'Inspect scraper blades, beater, seals and gaskets',
      'Check water flow and scale in water-cooled condensers, or clean air-cooled coils',
      'Check refrigerant pressures, compressor and fans',
      'Check display case temperature, defrost and glass heaters',
      'Review controller settings and alarm history',
    ],
    care: [
      'Replace scraper blades, seals and gaskets on the manufacturer’s schedule.',
      'Have water-cooled condensers descaled and water flow checked regularly.',
      'Clean and sanitize the machine as the manual directs after each production run.',
      'Keep the display case’s condenser clean and use night covers.',
      'Keep cases out of direct sun and away from air-conditioning drafts.',
    ],
    faqs: [
      {
        q: 'What temperature should a gelato display case be?',
        a: 'Gelato is served warmer than hard ice cream, usually around 7°F to 12°F (about −14°C to −11°C), depending on the recipe. A case that swings outside its setpoint changes texture quickly.',
      },
      {
        q: 'Why is my batch freezer taking longer than usual?',
        a: 'The most common causes are a dirty or scaled condenser, worn scraper blades and low refrigerant. On water-cooled machines, low water flow or a failing water regulating valve is a frequent culprit.',
      },
      {
        q: 'Do water-cooled gelato machines need special maintenance?',
        a: 'Yes. The condenser depends on steady water flow at the right temperature. Scale, low pressure or a failing regulating valve reduce cooling, so periodic descaling and flow checks keep batch times consistent.',
      },
    ],
  },
  {
    slug: 'wine-cooler-repair',
    name: 'Commercial Wine Cooler Repair',
    short: 'Wine coolers',
    icon: 'wine',
    category: 'refrigeration',
    serviceType: 'Commercial wine cooler and wine cellar cooling repair',
    title: 'Wine Cooler Repair, All Brands | Restaurant Repair USA',
    description:
      'Commercial wine cooler repair for any brand in Broward, Palm Beach and Martin: temperature swings, zone faults, condensation. Call (866) 627-7889.',
    h1: 'Commercial wine cooler repair for any brand',
    card: 'Any brand: temperature swings, dual-zone failures, condensation and humidity problems in wine coolers, wine walls and wine rooms.',
    heroPoints: [
      '24/7 emergency service',
      'Licensed, Manufacturer Certified & Insured',
      'Same-day service for most emergencies',
      'EPA 608 certified technicians',
      'Se habla español',
    ],
    intro: [
      'Wine is some of the most valuable inventory a restaurant holds, and it doesn’t forgive heat. We repair commercial wine coolers of any brand: reach-in and undercounter units, dual-zone cabinets, display wine walls and the cooling units behind wine rooms, for restaurants, hotels, clubs and wine bars across South Florida.',
      'Wine stores best around 55°F with steady humidity and little vibration. In a South Florida dining room, the cooler fights warm air, sunlit glass and constant door openings. Repeated temperature swings age wine faster than anyone wants.',
    ],
    problemsTitle: 'Wine cooler problems we fix',
    problems: [
      {
        title: 'Not cooling at all',
        body: 'A compressor or fan that won’t start, a tripped breaker, a failed start component or control board, a sealed-system leak or an evaporator iced solid. Move the bottles that matter somewhere cool while you call.',
      },
      {
        title: 'Temperature swings or running warm',
        body: 'A dirty condenser, a failing fan, a bad sensor or thermostat, worn door gaskets or low refrigerant. Built-in units with blocked ventilation are especially prone to it.',
      },
      {
        title: 'Runs nonstop',
        body: 'A clogged condenser, weak door seals, too little clearance around the cabinet or a failing fan can keep the compressor running without reaching setpoint. It drives up the power bill and wears the compressor out early.',
      },
      {
        title: 'One zone fine, the other not',
        body: 'Dual-zone units depend on separate sensors, fans and sometimes dampers. When one zone drifts, the fault is usually in that zone’s components or the control.',
      },
      {
        title: 'Condensation on the glass or inside',
        body: 'Worn gaskets, failed glass heaters, a blocked drain or high room humidity. Water inside the cabinet can damage labels and cabinetry.',
      },
      {
        title: 'Too dry or too humid',
        body: 'Wine room cooling units manage humidity as well as temperature. Air that’s too dry can dry out corks over time; air that’s too wet breeds mold on labels and racks.',
      },
      {
        title: 'Vibration or noise',
        body: 'Worn compressor mounts, a fan blade out of balance or a cabinet that isn’t level. Constant vibration is bad for wine and usually a sign of wear.',
      },
      {
        title: 'Controls, display or lights out',
        body: 'A failed controller or sensor, a bad power supply, an LED driver or a loose connection. A display that reads wrong is worth checking against a separate thermometer.',
      },
      {
        title: 'Door, lock or glass problems',
        body: 'Sagging hinges, flattened gaskets, a broken lock or fogged double-pane glass. A door that doesn’t seal lets warm, humid air in, which also drives condensation.',
      },
      {
        title: 'Wine room cooling unit failing',
        body: 'Ducted and split cooling systems fail like any refrigeration system: condenser, fans, refrigerant leaks, controls. Many of those faults are repairable without replacing the system.',
      },
    ],
    checks: [
      'Read the data plate to confirm make, model and refrigerant',
      'Log temperatures in each zone against their setpoints, using a separate thermometer',
      'Check the condenser, fans and compressor',
      'Check door gaskets, hinges and glass heaters',
      'Check refrigerant pressures on compressor-based units',
      'Inspect the drain and condensate handling',
      'For wine rooms, check the cooling unit, ducting and humidity control',
    ],
    care: [
      'Keep front vents on built-in units clear and leave the specified clearance.',
      'Clean the condenser or vent grille regularly.',
      'Keep units out of direct sun.',
      'Check door gaskets for gaps and replace them when they flatten.',
      'Verify the display reading with a separate thermometer now and then.',
    ],
    crossSell: {
      eyebrow: 'Repair or replace?',
      title: 'Commercial wine coolers for sale',
      text: 'When a repair no longer makes sense, we sell Infrico and Enofrigo commercial wine coolers, install them and service them after the sale.',
      path: '/wine-coolers/',
      label: 'See wine coolers',
    },
    faqs: [
      {
        q: 'Which brands of wine cooler do you repair?',
        a: 'Any brand. We work on commercial wine coolers, display cabinets, wine walls and wine room cooling systems from any maker. Have the make, model and serial number from the data plate ready when you call. If a part is needed, we source OEM and aftermarket parts.',
      },
      {
        q: 'What temperature should a restaurant wine cooler be?',
        a: 'Around 55°F (13°C) is the standard for storage. Serving temperatures differ: many restaurants keep whites colder and reds a little warmer than storage, which is why dual-zone units are popular.',
      },
      {
        q: 'Is a wine cooler just a refrigerator set warmer?',
        a: 'No. Wine coolers are built to hold a higher, steady temperature, keep humidity up, limit vibration and block UV light. A standard refrigerator runs too cold and too dry for long-term wine storage.',
      },
      {
        q: 'Is it worth repairing my wine cooler, or should I replace it?',
        a: 'Often a repair makes sense: fans, sensors, controls, gaskets and some refrigerant leaks are all repairable. Replacement tends to make sense when the sealed system has failed on an older unit, parts are no longer available or the cooler was too small for your bottle count. A technician can tell you after diagnosing it, and if you do replace it, we sell commercial wine coolers too.',
      },
      {
        q: 'Can a wine room cooling system be repaired instead of replaced?',
        a: 'Often, yes. Fans, controls, sensors and many refrigerant leaks are repairable. Replacement makes sense when the compressor has failed on an older system or the unit was undersized for the room.',
      },
      {
        q: 'How fast can you get here if my wine cooler stops cooling?',
        a: 'We answer 24 hours a day, 365 days a year, and most emergency calls see a technician the same day. While you wait, keep the door closed, move the bottles that matter to a cool spot out of direct sun and note the temperature and time.',
      },
    ],
  },
];


/** Display order: refrigeration, then the cooking line, then programs. */
const ORDER = [
  'ice-machine-repair',
  'walk-in-cooler-repair',
  'commercial-refrigeration-repair',
  'blast-freezer-repair',
  'gelato-machine-repair',
  'wine-cooler-repair',
  'commercial-oven-repair',
  'pizza-oven-repair',
  'commercial-fryer-repair',
  'commercial-dishwasher-repair',
  'espresso-machine-repair',
  'steamer-pasta-cooker-repair',
  'mixer-slicer-repair',
  '24-7-emergency-repair',
  'preventive-maintenance',
  'equipment-installation',
];
const rank = (slug: string) => {
  const i = ORDER.indexOf(slug);
  return i === -1 ? ORDER.length : i;
};

export const services: Service[] = [...core, ...servicesExtra1, ...servicesExtra2].sort(
  (a, b) => rank(a.slug) - rank(b.slug),
);

export const categories: { id: ServiceCategory; label: string; heading: string; blurb: string }[] = [
  {
    id: 'refrigeration',
    label: 'Refrigeration & ice',
    heading: 'Refrigeration and ice',
    blurb: 'The equipment that keeps food safe and the bar stocked: ice machines, walk-ins, reach-ins, blast chillers, gelato and wine.',
  },
  {
    id: 'kitchen',
    label: 'Cooking & kitchen equipment',
    heading: 'The cooking line and the rest of the kitchen',
    blurb: 'Ovens, pizza ovens, fryers, dish machines, espresso machines, steamers, mixers and slicers.',
  },
  {
    id: 'programs',
    label: 'Emergency, maintenance & installation',
    heading: 'Emergency service, maintenance and installation',
    blurb: 'Around-the-clock emergency repair, preventive maintenance plans and new equipment installed right.',
  },
];

export const servicesIn = (category: ServiceCategory) => services.filter((s) => s.category === category);
export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug);
