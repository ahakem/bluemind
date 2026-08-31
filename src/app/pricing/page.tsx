import { BASE_URL } from '@/lib/siteConfig';
import type { Metadata } from 'next';
import Pricing from '@/sections/Pricing';
import Membership from '@/sections/Membership';
import PricingCta from '@/sections/PricingCta';
import { pricingMessages } from '@/data/pricing';

export const metadata: Metadata = {
  title: pricingMessages.meta.title,
  description: pricingMessages.meta.description,
  keywords: [...pricingMessages.meta.keywords],
  openGraph: {
    title: `${pricingMessages.meta.title} | Blue Mind Freediving Amsterdam`,
    description: pricingMessages.meta.description,
    url: `${BASE_URL}/pricing`,
    type: 'website',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Blue Mind Freediving — Membership & Strippenkaart Pricing',
      },
    ],
  },
  alternates: {
    canonical: `${BASE_URL}/pricing`,
  },
};

export default function PricingPage() {
  return (
    <>
      <Pricing showCTA={false} />
      <Membership showCTA={false} />
      <PricingCta />
    </>
  );
}
