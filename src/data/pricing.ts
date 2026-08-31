// Pricing & membership page content.
//
// This repo has no i18n framework, so user-facing copy for the /pricing and
// /membership pages is kept here as message keys with the English strings
// shipped. Both routes share the same section components (see Pricing.tsx and
// Membership.tsx); only the hero framing and page metadata differ. Components
// must reference these keys rather than hardcoding literals, so the pages can
// be translated later by swapping this module.

export const MEMBER_APP_URL = 'https://app.bluemindfreediving.nl';
export const MEMBER_APP_REGISTER_URL = 'https://app.bluemindfreediving.nl/register';

export interface StrippenkaartTier {
  /** Stable key for React lists and future translation lookups. */
  key: string;
  /** Card name, e.g. "Starter". */
  name: string;
  /** Number of session credits on the card. */
  credits: string;
  /** How long the card stays valid after purchase. */
  validity: string;
  /** Price, formatted with currency. */
  price: string;
  /** Highlights this tier in the card grid. */
  featured?: boolean;
}

// Rendered as a card grid, one card per tier, in this order.
export const strippenkaartTiers: StrippenkaartTier[] = [
  { key: 'starter', name: 'Starter', credits: '5', validity: '4 months', price: '€41.35' },
  { key: 'regular', name: 'Regular', credits: '10', validity: '6 months', price: '€76.40', featured: true },
  { key: 'season', name: 'Season', credits: '15', validity: '10 months', price: '€109.80' },
];

export const pricingMessages = {
  meta: {
    title: 'Pricing — Membership & Strippenkaart',
    description:
      'What it costs to train with Blue Mind Freediving: a flat €15 yearly membership plus a strippenkaart — a prepaid card of pool-session credits. See card tiers, validity, and cancellation rules.',
    keywords: [
      'freediving membership cost amsterdam',
      'strippenkaart freediving',
      'blue mind freediving pricing',
      'pool session credits amsterdam',
      'freediving club fees netherlands',
    ],
  },
  hero: {
    eyebrow: 'Costs & Fees',
    title: 'Membership & Strippenkaart Pricing',
    intro:
      'Membership is a flat yearly fee. Pool sessions are paid for separately with a strippenkaart — a prepaid card of session credits you buy once and use to book sessions.',
  },
  // Scannable "at a glance" figures shown under the hero on both pages.
  figures: [
    { value: '€15', label: 'per year — membership' },
    { value: '€10', label: 'one-time access card' },
    { value: 'from €41.35', label: 'per strippenkaart' },
  ],
  // Hero framing and metadata for the /membership route, which reuses the
  // pricing sections but leads with joining the club.
  membershipPage: {
    eyebrow: 'Join the Club',
    title: 'Become a Member',
    intro:
      'Membership is a flat yearly fee, and pool sessions are paid for separately with a strippenkaart. Here is what it costs and how to get started.',
    meta: {
      title: 'Become a Member — Join Blue Mind Freediving',
      description:
        'Join Blue Mind Freediving, a nonprofit freediving association in Amsterdam. See what membership and a strippenkaart cost, then register in three steps.',
      keywords: [
        'freediving membership amsterdam',
        'join freediving club amsterdam',
        'blue mind freediving membership',
        'become a member freediving netherlands',
        'freediving association amsterdam',
      ],
    },
  },
  membership: {
    title: 'Annual membership',
    price: '€15 per year',
    priceNote:
      'set by the board. Covers organisation and running costs.',
    accessCard:
      'A one-time €10 access card fee applies when you join.',
    renewal:
      'The membership year starts 1 May; membership auto-renews unless cancelled by 1 April.',
  },
  cards: {
    title: 'Strippenkaart cards',
    creditsLabel: 'Credits',
    validityLabel: 'Valid for',
    priceLabel: 'Price',
    featuredLabel: 'Most popular',
    notesTitle: 'Good to know',
    notes: [
      '1 credit = 1 session in a 25 m pool; a session in a 50 m pool costs 2 credits. A few special sessions cost more; the amount is always shown before you confirm a booking.',
      'Cards are bought from the “My Cards” page in the member app — pay from your BlueMind balance, online by iDEAL or card, or part balance and part online.',
      'Unused credits expire together with the card and are not refunded.',
      'Prices and validity are set by the board and may change over time.',
    ],
  },
  trial: {
    title: 'Trial sessions',
    body:
      'Not a member yet? You can pay for a trial session without a strippenkaart — directly at booking. After your trial, join as a member to buy a strippenkaart.',
  },
  cancellations: {
    title: 'Cancellations & refunds',
    points: [
      'Cancel at least 60 days before a session to be eligible for a credit refund.',
      'A cancelled booking’s credit is only returned when credit refunds on cancellation are currently enabled by the board; otherwise the credit is used.',
    ],
  },
  cta: {
    title: 'Ready to get in the water?',
    body: 'Join as a member to buy a strippenkaart, or try a session first.',
    primary: 'Become a member',
    primaryAriaLabel: 'Become a member — register in the member app',
    secondary: 'Book a trial session',
    secondaryAriaLabel: 'Book a trial session in the member app',
  },
} as const;
