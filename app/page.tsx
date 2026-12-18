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
    a: 'Advertised rental truck cubic footage measures an empty box from wall to wall. Irregular furniture shapes, wheel wells, and necessary tie-down gaps mean only about 82% of gross volume is realistically usable.',
  },
  {
    q: 'What size moving truck do I need for a 1-bedroom or 2-bedroom apartment?',
    a: 'A 1-bedroom apartment typically fits in a 10ft to 15ft truck depending on furniture volume, while a 2-bedroom apartment generally requires a 15ft or 20ft moving truck.',
  },
  {
    q: 'Does TruckSizer check weight limits as well as cubic feet?',
    a: 'Yes. Every item in your inventory adds an estimated weight in pounds and is checked against the selected truck maximum payload rating so heavy loads are flagged before moving day.',
  },
];

export default function Home() {
  return (
    <main>
      <h1 className="sr-only">
        Moving Truck Sizing Calculator &amp; 2.5D Visual Cargo Planner
      </h1>
      <AppShell initialPreset="studio" initialTruckId="10ft" showFooter={false} />

      {/* Server-rendered SEO & operational methodology section above the global footer */}
      <section
        aria-labelledby="how-calculator-works-heading"
        className="border-t border-[#1F242F] bg-[#090A0C] px-4 sm:px-8 py-12 text-zinc-300"
      >
        <div className="max-w-5xl mx-auto space-y-10">
          <div className="space-y-4">
            <h2
              id="how-calculator-works-heading"
              className="text-xl sm:text-2xl font-bold text-white tracking-tight"
            >
              How to Choose the Right Moving Truck Size Without Guessing
            </h2>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Picking between a 10ft, 15ft, 20ft, and 26ft rental truck comes down to usable floor
              footprint, overhead door clearance, and payload capacity, not just the advertised
              cubic feet printed on the side of the box. Rental fleets measure gross interior
              volume from bare wall to bare wall. Once you load real household goods, wheel well
              housings, mattress edges, sofa armrests, and tie-down strap gaps eat into that space.
              TruckSizer models your move using packed furniture orientations and automatically
              reserves an 18% packing inefficiency buffer so your load plan reflects how a real crew
              stacks a truck.
            </p>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Before booking, inspect{' '}
              <Link href="/dimensions/20ft-uhaul-specs" className="text-[#FF5500] hover:underline">
                exact interior truck dimensions
              </Link>
              , explore{' '}
              <Link href="/truck-size/2-bedroom-apartment" className="text-[#FF5500] hover:underline">
                room-by-room sizing guides
              </Link>
              , or read our in-depth{' '}
              <Link href="/guides" className="text-[#FF5500] hover:underline">
                moving truck planning guides
              </Link>
              .
            </p>
          </div>

          {/* Operational Fleet Breakdown */}
          <div className="space-y-4">
            <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight">
              Interior Dimensions, Door Clearances, and Ramp Specs by Truck Size
            </h2>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Every rental truck class behaves differently at the curb. A 10ft cargo truck has a low
              step-in deck (around 24 to 29 inches off the pavement) with no loading ramp, making it
              easy to parallel park on city streets for studio moves, though its 74-inch interior
              height and roughly 70-inch rear roll-up door opening limit tall upright items. Stepping
              up to a 15ft or 16ft truck introduces a pull-out aluminum loading ramp (typically 26 to
              30 inches wide), an 86-inch interior ceiling, and an overhead cab shelf (Mom&apos;s Attic)
              that holds wardrobe boxes and fragile cartons off the main floor.
            </p>
            <p className="text-sm text-zinc-400 leading-relaxed">
              The 20ft truck adds five extra feet of deck length (240 inches total) while keeping
              the same 92-inch width and 86-inch height as a 15ft model, which is ideal for
              two-bedroom houses and three-bedroom apartments. At the top end, a 26ft commercial-box
              rental expands to 312 inches long, 98 inches wide, and up to 99 inches tall, but its
              higher 36-to-42-inch deck height requires careful ramp footing and 12-to-13-foot
              exterior bridge clearance. Note that U-Haul low-deck models eliminate interior wheel
              wells on most mid-size boxes, whereas Penske and Budget 16ft and 26ft trucks sit on
              higher commercial chassis with flat, unobstructed floors.
            </p>

            <div className="overflow-x-auto rounded-lg border border-[#1F242F] bg-[#111318]">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-[#1F242F] bg-[#0B0D12] text-zinc-400 uppercase text-[11px]">
                    <th className="p-3 font-semibold">Truck Class</th>
                    <th className="p-3 font-semibold">Typical Home Fit</th>
                    <th className="p-3 font-semibold">Usable Volume (82%)</th>
                    <th className="p-3 font-semibold">Door &amp; Ramp Notes</th>
                    <th className="p-3 font-semibold">Max Payload</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1F242F] text-zinc-300">
                  <tr>
                    <td className="p-3 font-semibold text-white">10ft Truck</td>
                    <td className="p-3">Studio or small 1-bedroom</td>
                    <td className="p-3 font-mono text-[#10B981]">329 cu ft</td>
                    <td className="p-3">No ramp, low step-in deck, ~70&quot; door height</td>
                    <td className="p-3 font-mono">2,810 lbs</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-white">15ft Truck</td>
                    <td className="p-3">1-bedroom to 2-bedroom apt</td>
                    <td className="p-3 font-mono text-[#10B981]">626 cu ft</td>
                    <td className="p-3">Pull-out ramp, Mom&apos;s Attic, ~77&quot; door height</td>
                    <td className="p-3 font-mono">6,385 lbs</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-white">20ft Truck</td>
                    <td className="p-3">2-bedroom house or 3-bedroom apt</td>
                    <td className="p-3 font-mono text-[#10B981]">833 cu ft</td>
                    <td className="p-3">Pull-out ramp, Mom&apos;s Attic, ~77&quot; door height</td>
                    <td className="p-3 font-mono">5,700 lbs</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-white">26ft Truck</td>
                    <td className="p-3">3-bedroom to 4-bedroom house</td>
                    <td className="p-3 font-mono text-[#10B981]">1,379 cu ft</td>
                    <td className="p-3">Wide ramp, high dock deck, ~85&quot; door height</td>
                    <td className="p-3 font-mono">9,010 lbs</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Weight Distribution & Provider Fees */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-xl border border-[#1F242F] bg-[#111318] p-5 space-y-3">
              <h2 className="text-base font-bold text-white">
                Step-by-Step Weight Distribution Rules
              </h2>
              <p className="text-xs text-zinc-400 leading-relaxed">
                A poorly balanced truck sways on the highway and strains braking distance. Keep
                roughly 60% of your cargo weight in the front half of the cargo box ahead of the
                rear axle, and distribute heavy items evenly from left to right.
              </p>
              <ol className="list-decimal pl-4 space-y-1.5 text-xs text-zinc-300">
                <li>Stand mattresses, box springs, and dining tabletops on edge along the left wall rail and strap them tight.</li>
                <li>Place refrigerators, washers, and upright sofas flush against the front cab bulkhead.</li>
                <li>Set heavy dressers and bookcases flat on the floor deck along the centerline, never stacked high.</li>
                <li>Build floor-to-ceiling tiers of heavy, medium, and light boxes directly in front of bulkhead furniture.</li>
                <li>Load patio gear, lawn tools, and last-minute items near the roll-up door only after heavy weight is anchored forward.</li>
              </ol>
            </div>

            <div className="rounded-xl border border-[#1F242F] bg-[#111318] p-5 space-y-3">
              <h2 className="text-base font-bold text-white">
                Mileage, Fuel, and Fee Differences Across Providers
              </h2>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Base daily rates rarely tell the full cost story. On local in-town moves, U-Haul,
                Penske, and Budget charge a low daily base rate plus a per-mile fee (often $0.69 to
                $1.19 per mile) and fuel replacement. On one-way long-distance moves, providers
                typically bundle a fixed mileage allowance and multi-day window into a single flat
                quote.
              </p>
              <ul className="list-disc pl-4 space-y-1.5 text-xs text-zinc-300">
                <li>
                  <strong>Fuel Economy:</strong> Expect 10 to 12 MPG on a 10ft truck, 8 to 10 MPG on
                  15ft and 20ft gas trucks, and 6 to 8 MPG on a loaded 26ft truck.
                </li>
                <li>
                  <strong>Door &amp; Ramp Gear:</strong> Confirm whether furniture pads and a utility
                  dolly are included or billed as daily add-ons.
                </li>
                <li>
                  <strong>Upgrade Timing:</strong> If TruckSizer shows 71% or higher fill capacity,
                  upgrading one truck size is almost always cheaper than paying for extra local
                  mileage on a second trip.
                </li>
              </ul>
            </div>
          </div>

          {/* Frequently Asked Questions Directly Above Global Footer */}
          <div className="space-y-4 pt-4 border-t border-[#1F242F]">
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
