/** Fictional screen-design fixtures. No API, storage or genuine availability. */
export const profiles = [
  {
    id: "sample-alex",
    name: "Alex Morgan",
    initials: "AM",
    headline: "A thoughtful clean, every time.",
    areas: "E1 · E2",
    rate: 2200,
    service: "Home cleaning",
    about:
      "A fictional independent cleaner profile for reviewing home-cleaning layouts. Example services include kitchens, bathrooms and general tidying.",
  },
  {
    id: "sample-sam",
    name: "Sam Taylor",
    initials: "ST",
    headline: "Fresh workplaces. Clear plans.",
    areas: "SW1 · SW3",
    rate: 2500,
    service: "Workplace cleaning",
    about:
      "A fictional workplace-cleaning profile. Scope, equipment and access arrangements would be agreed directly before a real booking.",
  },
  {
    id: "sample-jordan",
    name: "Jordan Ellis",
    initials: "JE",
    headline: "Space to enjoy your home.",
    areas: "E1 · N1",
    rate: 2400,
    service: "Home cleaning",
    about:
      "A fictional profile demonstrating customer choice and cleaner-set prices. No identity or verification evidence has been checked.",
  },
] as const;
export type SampleProfile = (typeof profiles)[number];
export const money = (pence: number) => `£${(pence / 100).toFixed(2)}`;
export const sampleSlots = [
  "Mon 11 Jan · 09:00",
  "Tue 12 Jan · 13:00",
  "Thu 14 Jan · 10:00",
];
