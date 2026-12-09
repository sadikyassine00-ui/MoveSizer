import Link from 'next/link';
import { AppShell } from '@/components/layout/AppShell';
import { FooterInfoSection } from '@/components/layout/FooterInfoSection';

const HOME_FAQS = [
  {
    q: 'How does the TruckSizer moving truck size calculator work?',
    a: 'Select a home preset or adjust your bedroom count, occupants, and packing density. TruckSizer sums the exact packed cubic footage of your furniture and boxes, applies an 18% real-world packing inefficiency buffer, and simulates a 4-phase 2.5D load inside 10ft, 15ft, 20ft, and 26ft trucks.',
  },
  {
    q: 'Why does TruckSizer include an 18% packing buffer?',
    a: 'Advertised rental truck cubic footage measures an empty box from wall to wall. Irregular furniture shapes, wheel wells, and necessary tie-down gaps mean only ~82% of gross volume is realistically usable.',
  },
  {
    q: 'What size moving truck do I need for a 1-bedroom or 2-bedroom apartment?',
    a: 'A 1-bedroom apartment typically fits in a 10ft to 15ft truck depending on furniture volume, while a 2-bedroom apartment generally requires a 15ft or 16ft moving truck.',
  },
  {
    q: 'Does TruckSizer check weight limits as well as cubic feet?',
    a: 'Yes. Every item in your inventory adds an estimated weight in pounds and is checked against the selected truck’s maximum payload rating so heavy loads are flagged before moving day.',
  },
];

export default function Home() {
  return (
    <main>
      <h1 className="sr-only">
        Moving Truck Sizing Calculator &amp; 2.5D Visual Cargo Planner
      </h1>
      <AppShell initialPreset="studio" initialTruckId="10ft" showFooter={false} />

      {/* Server-rendered SEO & methodology section below the interactive workspace */}
      <section
        aria-labelledby="how-calculator-works-heading"
        className="border-t border-[#1F242F] bg-[#090A0C] px-4 sm:px-8 py-12 text-zinc-300"
      >
        <div className="max-w-5xl mx-auto space-y-8">
          <div className="space-y-3">
            <h2
              id="how-calculator-works-heading"
              className="text-xl sm:text-2xl font-bold text-white tracking-tight"
            >
              How the Moving Truck Size Calculator Estimates Your Load
            </h2>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Choosing between a 10ft, 15ft, 20ft, or 26ft rental truck comes down to usable floor
              space and ceiling height, not just advertised cubic feet. TruckSizer models your
              household move using real-world packed furniture dimensions: mattresses and
              tabletops stood on edge along the side wall, sofas stood vertically against the front
              bulkhead, heavy dressers placed flat on the deck, and uniform box tiers stacked
              floor-to-ceiling.
            </p>
            <p className="text-sm text-zinc-400 leading-relaxed">
              To prevent moving-day overflow, the calculator reserves an 18% real-world packing
              inefficiency buffer on top of your item volume and tracks total estimated payload
              weight. When your load crosses 71% usable capacity, TruckSizer highlights tight
              clearance and lets you test the next truck size in one click or inspect{' '}
              <Link href="/dimensions/20ft-uhaul-specs" className="text-[#FF5500] hover:underline">
                exact interior truck dimensions
              </Link>{' '}
              and{' '}
              <Link href="/truck-size/2-bedroom-apartment" className="text-[#FF5500] hover:underline">
                room-by-room sizing guides
              </Link>
              .
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-lg font-bold text-white tracking-tight">
              Frequently Asked Questions
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {HOME_FAQS.map((faq) => (
                <div
                  key={faq.q}
                  className="rounded-xl border border-[#1F242F] bg-[#111318] p-4 space-y-1.5"
                >
                  <h3 className="text-sm font-semibold text-white">{faq.q}</h3>
                  <p className="text-xs text-zinc-400 leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FooterInfoSection />
    </main>
  );
}
