import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Info, Truck, Layers, FileText, ShieldCheck } from 'lucide-react';
import { absoluteUrl } from '@/lib/siteUrl';
import { GlobalFooter } from '@/components/layout/GlobalFooter';

export const metadata: Metadata = {
  title: 'About TruckSizer | Moving Truck Volume Calculator & Load Planner',
  description:
    'Learn how TruckSizer calculates moving truck cargo volume, models 2.5D isometric load plans, and generates printable load manifests for US rental fleets.',
  alternates: {
    canonical: absoluteUrl('/about'),
  },
  openGraph: {
    title: 'About TruckSizer | Moving Truck Volume Calculator & Load Planner',
    description:
      'Learn how TruckSizer calculates moving truck cargo volume, models 2.5D isometric load plans, and generates printable load manifests for US rental fleets.',
    url: absoluteUrl('/about'),
    type: 'website',
    siteName: 'TruckSizer',
  },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#090A0C] text-[#F8F9FA] flex flex-col font-sans">
      <header className="h-14 border-b border-[#1F242F] bg-[#111318] px-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 text-white font-semibold text-base hover:opacity-90">
          <ArrowLeft className="w-4 h-4 text-zinc-400" />
          <span>TRUCK<span className="text-[#FF5500]">SIZER</span></span>
        </Link>
        <Link
          href="/"
          className="px-3 py-1.5 rounded-md bg-[#FF5500] hover:bg-[#E04B00] text-white text-xs font-semibold transition-colors"
        >
          Open Calculator
        </Link>
      </header>

      <main className="flex-1 max-w-3xl w-full mx-auto p-6 sm:p-10 space-y-8 text-zinc-300 text-sm leading-relaxed">
        <div className="space-y-2 border-b border-[#1F242F] pb-5">
          <div className="flex items-center gap-1.5 text-xs text-[#0066FF] font-semibold uppercase tracking-wider">
            <Info className="w-4 h-4" />
            <span>About TruckSizer</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Moving Truck Volume Calculator &amp; Load Manifest Tool
          </h1>
          <p className="text-sm text-zinc-400">
            TruckSizer is a free spatial planning utility built to help renters and households choose the right moving truck size before booking.
          </p>
        </div>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-white flex items-center gap-2">
            <Truck className="w-4 h-4 text-[#FF5500]" />
            <span>Why We Built TruckSizer</span>
          </h2>
          <p>
            Advertised moving truck cubic footage measures an empty cargo box from wall to wall. On moving day, irregular furniture shapes, wheel wells, tie-down gaps, and ceiling clearances reduce usable space. Choosing a truck based on bedroom count alone often leads to overflow or paying for an unnecessarily large vehicle.
          </p>
          <p>
            TruckSizer replaces guesswork with real-world packed furniture bounds, an 18% packing inefficiency safety buffer, and payload weight checks across standard 10ft, 15ft, 20ft, and 26ft US rental trucks.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-white flex items-center gap-2">
            <Layers className="w-4 h-4 text-[#0066FF]" />
            <span>How the Volume Calculator Works</span>
          </h2>
          <ul className="list-disc pl-5 space-y-2 text-zinc-300">
            <li>
              <strong>Packed Orientation Bounds:</strong> Mattresses, box springs, and dining tabletops are modeled stood on edge along the side wall, while 3-seat sofas and loveseats are modeled upright against the front bulkhead.
            </li>
            <li>
              <strong>18% Safety Buffer:</strong> Every truck&apos;s usable capacity is capped at 82% of gross interior volume so you see caution warnings at 71% and critical overflow alerts above 85%.
            </li>
            <li>
              <strong>2.5D Isometric Visualizer:</strong> Items are placed through a 5-phase loading sequence covering side rails, front bulkhead, floor deck, Mom&apos;s Attic overhead shelf, and vertical box tiers.
            </li>
            <li>
              <strong>Payload Weight Tracking:</strong> Total estimated cargo weight is checked against each vehicle&apos;s maximum payload rating in pounds.
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-white flex items-center gap-2">
            <FileText className="w-4 h-4 text-[#10B981]" />
            <span>Printable Load Manifest &amp; Box Checklist</span>
          </h2>
          <p>
            Once your inventory is sized, TruckSizer generates a print-ready Load Manifest containing your exact box count breakdown (small, medium, large, and wardrobe boxes), estimated cargo weight, and a 4-phase loading order you can hand to helpers on moving day.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-white flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#FF5500]" />
            <span>Fleet Independence &amp; Transparency</span>
          </h2>
          <p>
            TruckSizer is an independent planning tool and is not owned by or affiliated with U-Haul, Penske, Budget Truck Rental, or any specific carrier. Interior dimensions and payload figures are compiled from published US rental fleet specifications for comparison and sizing guidance.
          </p>
          <p className="text-zinc-400">
            For full details on our formulas, visit{' '}
            <Link href="/how-we-calculate" className="text-[#FF5500] hover:underline">
              How We Calculate
            </Link>
            . To reach our team, visit our{' '}
            <Link href="/contact" className="text-[#FF5500] hover:underline">
              Contact page
            </Link>
            .
          </p>
        </section>
      </main>

      <GlobalFooter />
    </div>
  );
}
