import { BASE_URL } from '@/lib/siteConfig';
import type { Metadata } from 'next';
import Pricing from '@/sections/Pricing';
import Membership from '@/sections/Membership';
import PricingCta from '@/sections/PricingCta';
import { pricingMessages } from '@/data/pricing';

const page = pricingMessages.membershipPage;

export const metadata: Metadata = {
  title: page.meta.title,
  description: page.meta.description,
  keywords: [...page.meta.keywords],
  openGraph: {
    title: `${page.title} | Blue Mind Freediving Amsterdam`,
    description: page.meta.description,
    url: `${BASE_URL}/membership`,
    type: 'website',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Blue Mind Freediving Membership',
      },
    ],
  },
  alternates: {
    canonical: `${BASE_URL}/membership`,
  },
};

export default function MembershipPage() {
  return (
    <>
      <Pricing
        sectionId="membership"
        headingId="membership-heading"
        eyebrow={page.eyebrow}
        heading={page.title}
        intro={page.intro}
        showCTA={false}
      />
      <Membership showCTA={false} />
      <PricingCta />
    </>
  );
}
