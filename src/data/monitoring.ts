/**
 * Real-time equipment monitoring: the owner's proprietary system, available now.
 * Confirmed: chefs and technicians see cooler temperatures in real time; technicians also see
 * compressor, condenser and evaporator temperatures; technicians are alerted when a unit shows
 * signs of pre-failure; equipment is tracked and documented. Don't add hardware details,
 * alert channels, prices or compatibility claims unless the owner confirms them.
 */
export const monitoring = {
  title: 'Real-Time Equipment Monitoring | Restaurant Repair USA',
  description:
    'Live walk-in and cooler temperatures for chefs; compressor, condenser and evaporator readings for technicians; and alerts when a unit shows signs of failing.',
  h1: 'Real-time equipment monitoring',
  lede: 'Our proprietary monitoring system shows your kitchen and our technicians what your refrigeration is doing right now, and alerts a technician when a unit starts showing signs of failure, before it goes down.',
  audiences: [
    {
      icon: 'fridge' as const,
      eyebrow: 'For chefs and managers',
      title: 'Every cooler and freezer temperature, live',
      body: 'See the temperature of each walk-in, reach-in and freezer in real time, instead of finding out at the morning temperature log or when a delivery won’t fit. A box drifting toward 41°F gets noticed while there’s still time to act.',
      points: ['Walk-in coolers and freezers', 'Reach-ins and prep tables', 'Real time, not once a shift'],
    },
    {
      icon: 'wrench' as const,
      eyebrow: 'For our technicians',
      title: 'Compressor, condenser and evaporator temperatures',
      body: 'Our technicians see beyond the box temperature, into the refrigeration system itself. A condenser running hotter than it should, an evaporator icing up or a compressor working too hard shows up in the readings before it shows up as a warm walk-in.',
      points: ['Compressor temperatures', 'Condenser temperatures', 'Evaporator temperatures'],
    },
    {
      icon: 'alert' as const,
      eyebrow: 'Pre-failure alerts',
      title: 'An alert before the breakdown',
      body: 'When a unit starts showing signs of pre-failure, a technician is alerted. The fix can then happen on a planned visit, during your quiet hours, rather than as an emergency call in the middle of service with product at risk.',
      points: ['Signs of failure flagged early', 'Repairs planned, not rushed', 'Less product lost'],
    },
  ],
  tracking: {
    title: 'Every unit tracked and documented',
    body: 'Each piece of monitored equipment has its own record: what it is, where it is, its readings, its service history and its maintenance schedule. Together with the PM service tag on the unit itself, you always know what was done, when, and what’s due next.',
    points: [
      'One record per unit, across every location',
      'Service history and work performed',
      'Next preventive maintenance due',
      'Records you can pull up when an inspector asks',
    ],
  },
  faqs: [
    {
      q: 'Who can see the readings?',
      a: 'Your chefs and managers see the temperatures of your coolers and freezers in real time. Our technicians see those too, plus compressor, condenser and evaporator temperatures for the refrigeration systems behind them.',
    },
    {
      q: 'What counts as a sign of pre-failure?',
      a: 'Readings that move away from how a unit normally runs: a box that takes longer to recover after the door opens, a condenser running hotter than usual, an evaporator that keeps icing up or a compressor working harder than it should. Those changes usually come weeks before a breakdown.',
    },
    {
      q: 'Does monitoring replace preventive maintenance?',
      a: 'No. Monitoring tells you when something is changing; maintenance visits keep coils, drains, gaskets and controls in shape so fewer things change in the first place. Most kitchens get the most out of both, and maintenance plan members also get priority dispatch.',
    },
    {
      q: 'Can it work with the equipment I already have?',
      a: 'Tell us what you run, how many units and how many locations, and we’ll confirm how monitoring would be set up for your kitchen.',
    },
  ],
};
