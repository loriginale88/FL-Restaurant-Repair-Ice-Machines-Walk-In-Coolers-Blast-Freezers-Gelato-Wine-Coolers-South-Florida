/**
 * Preventive maintenance plans. No prices on the site: customers request a quote.
 * The only member incentive the owner has confirmed is priority dispatch; don't add
 * discounts, waived fees or free visits unless the owner confirms them.
 */
export interface Plan {
  id: 'quarterly' | 'monthly';
  name: string;
  cadence: string;
  bestFor: string;
  includes: string[];
  featured?: boolean;
}

export const plans: Plan[] = [
  {
    id: 'quarterly',
    name: 'Quarterly plan',
    cadence: 'A scheduled visit every 3 months',
    bestFor: 'Most restaurants, cafés, bakeries and bars',
    featured: true,
    includes: [
      'Visits on a set calendar, booked ahead around your service hours',
      'The full preventive maintenance checklist on every unit in the plan',
      'A PM service tag on each unit: date, work performed, technician and next PM due',
      'A documented service history for every unit',
      'Priority dispatch when an emergency call comes in',
    ],
  },
  {
    id: 'monthly',
    name: 'Monthly plan',
    cadence: 'A scheduled visit every month',
    bestFor: 'High-volume kitchens, hotels, clubs and rooftop units',
    includes: [
      'Everything in the Quarterly plan, every month',
      'Condenser coils, filters and drains kept clean in kitchens that load them fast',
      'Problems caught weeks earlier on equipment that runs hardest',
      'A documented service history for every unit',
      'Priority dispatch when an emergency call comes in',
    ],
  },
];

export const memberPerk = {
  title: 'Plan members get priority dispatch',
  body: 'When something goes down, a maintenance plan member’s emergency call goes to the front of the line, 24 hours a day, 365 days a year.',
};
