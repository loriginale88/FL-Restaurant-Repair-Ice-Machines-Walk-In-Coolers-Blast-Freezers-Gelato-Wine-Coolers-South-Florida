import type { Checklist } from './types';

export const checklist: Checklist = {
  title: 'Commercial Kitchen Maintenance Checklist (Printable)',
  description:
    'Printable maintenance checklist for commercial kitchens: weekly, monthly and quarterly tasks for refrigeration, fryers, ovens, ice machines, dish and espresso.',
  h1: 'Commercial Kitchen Maintenance Checklist',
  intro: [
    'Most late-night breakdowns give warning signs weeks ahead of time. This checklist sets out the weekly, monthly and quarterly tasks, sorted by equipment, that catch those signs while the fix is still small. Print it, post it in the office, and write a person’s name next to every section, not just a shift.',
    'Each section says who owns it. The closing crew can finish the weekly list in about ten minutes without tools. A manager owns the monthly list. Most of the quarterly list is technician work, so put it on the calendar and book it ahead.',
  ],
  proNote:
    'PRO marks a job for a certified technician. Work on gas lines, refrigerant or electrical panels is never a do-it-yourself job: it puts your staff at risk, and a mistake can turn a small repair into a large one. Your crew’s part is to notice the problem, log it and call.',
  sections: [
    {
      heading: 'Weekly',
      owner: 'Closing crew, about 10 minutes, no tools',
      groups: [
        {
          equipment: 'Walk-ins and reach-ins',
          items: [
            { text: 'Log the actual temperature of every unit: coolers at 40°F or below, freezers at 0°F or below. Note any change from the day before.' },
            { text: 'Look over door gaskets for tears, and run the dollar-bill test on at least one door of each unit.' },
          ],
        },
        {
          equipment: 'Fryers',
          items: [
            { text: 'Skim and filter the oil.' },
            { text: 'Note whether recovery after a basket drop is slower than usual.' },
          ],
        },
        {
          equipment: 'Pizza deck ovens',
          items: [
            { text: 'Once the oven is cold, brush and vacuum the stones.' },
            { text: 'Vacuum flour dust from around the burner air intakes, never inside the burner compartment.' },
          ],
        },
        {
          equipment: 'Dish machine',
          items: [
            { text: 'Read the final-rinse temperature or sanitizer level, and confirm it with a temperature label or test strip.' },
            { text: 'Clean the wash arms and the strainer pans.' },
          ],
        },
        {
          equipment: 'Espresso machine',
          items: [
            { text: 'Backflush the groups as the machine’s cleaning instructions describe.' },
            { text: 'Soak the portafilters and baskets.' },
            { text: 'Wipe and purge the steam wands.' },
          ],
        },
        {
          equipment: 'Ice machine',
          items: [
            { text: 'Keep the scoop in its holder, outside the bin.' },
            { text: 'Make sure the bin door closes all the way.' },
            { text: 'Listen through a harvest for any new or unusual noise.' },
          ],
        },
        {
          equipment: 'Hood filters',
          items: [
            { text: 'Check how much grease the filters are holding, and wash or swap any that are saturated.' },
          ],
        },
      ],
    },
    {
      heading: 'Monthly',
      owner: 'Manager',
      groups: [
        {
          equipment: 'Refrigeration (walk-ins and reach-ins)',
          items: [
            { text: 'Switch the unit off, then brush and vacuum the condenser coils. A dirty condenser is one of the most common failures, and one of the easiest to prevent.' },
            { text: 'Check the evaporator coil for ice, and make sure the drain line drips freely.' },
            { text: 'Confirm door closers and strip curtains seal properly. Clean gaskets with mild soap and water only.' },
          ],
        },
        {
          equipment: 'Cooking line: fryers, ranges, ovens and griddles',
          items: [
            { text: 'Boil out the fryers, look over the baskets and check any oil-level sensors.' },
            { text: 'Watch the burner flames. A steady blue flame is healthy; yellow or lifting flames mean it’s time to book a technician.' },
            { text: 'Check oven door seals and hinges, and compare an oven thermometer with the dial.' },
            { text: 'With the power off and the equipment cool, degrease around the pilots and control panels. Leave gas valves and fittings alone.' },
          ],
        },
        {
          equipment: 'Ice machine',
          items: [
            { text: 'Inspect the water filter cartridge and replace it if it’s due. Hard local water wears filters out quickly.' },
            { text: 'Sanitize the inside of the bin.' },
            { text: 'Check cube size and clarity. Small or cloudy cubes are an early sign of scale.' },
          ],
        },
        {
          equipment: 'Dish machine',
          items: [
            { text: 'Delime following your chemical supplier’s directions.' },
            { text: 'Check the detergent, sanitizer and rinse-aid tubing for kinks and cracks.' },
            { text: 'Compare wash and rinse temperatures with the data plate. High-temperature machines need a 180°F final rinse at the manifold.' },
          ],
        },
        {
          equipment: 'Espresso machine',
          items: [
            { text: 'Check the shower screens for buildup.' },
            { text: 'If the portafilter locks past 90 degrees, schedule a group gasket replacement.', pro: true },
            { text: 'Confirm brew pressure reads about 9 bar during a shot, and that steam boiler pressure matches the machine’s spec.' },
          ],
        },
      ],
    },
    {
      heading: 'Quarterly',
      owner: 'Calendar reminder; book PRO items ahead',
      groups: [
        {
          equipment: 'Hood and exhaust',
          items: [
            { text: 'Look over the reachable parts of the hood plenum and fan area for grease buildup.' },
            { text: 'Keep professional hood and duct cleaning on the NFPA 96 schedule for your type of cooking.', pro: true },
          ],
        },
        {
          equipment: 'Refrigeration',
          items: [
            { text: 'Full coil cleaning, refrigerant charge and superheat check, and a defrost cycle test.', pro: true },
          ],
        },
        {
          equipment: 'Gas equipment',
          items: [
            { text: 'Manifold gas pressure, safety valves and thermostat calibration.', pro: true },
          ],
        },
        {
          equipment: 'Ice machine',
          items: [
            { text: 'Full descale and sanitize, done by a technician or by staff trained on the manual’s procedure.', pro: true },
          ],
        },
        {
          equipment: 'Espresso machine',
          items: [
            { text: 'Boiler descale and inspection, plus checks of the pressure control and vacuum breaker.', pro: true },
          ],
        },
        {
          equipment: 'Mixers and slicers',
          items: [
            { text: 'Gearbox oil level, belt tension, and the condition of blades and guards.', pro: true },
          ],
        },
        {
          equipment: 'This checklist',
          items: [
            { text: 'Review the log. If something has been flagged on two checks in a row, book a service call now, before it breaks down.' },
          ],
        },
      ],
    },
  ],
};
