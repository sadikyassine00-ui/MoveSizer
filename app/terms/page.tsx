import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, FileCheck } from 'lucide-react';
import { absoluteUrl } from '@/lib/siteUrl';
import { GlobalFooter } from '@/components/layout/GlobalFooter';

export const metadata: Metadata = {
  title: 'Terms of Use | TruckSizer',
  description: 'Terms of Use and estimation disclaimer for the TruckSizer volumetric moving calculator.',
  alternates: {
    canonical: absoluteUrl('/terms'),
  },
  openGraph: {
    title: 'Terms of Use | TruckSizer',
    description: 'Terms of Use and estimation disclaimer for the TruckSizer volumetric moving calculator.',
    url: absoluteUrl('/terms'),
    type: 'website',
    siteName: 'TruckSizer',
  },
};

export default function TermsPage() {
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

      <main className="flex-1 max-w-3xl w-full mx-auto p-6 sm:p-10 space-y-6 text-zinc-300 text-xs sm:text-sm leading-relaxed">
        <div className="space-y-1.5 border-b border-[#1F242F] pb-4">
          <div className="flex items-center gap-1.5 text-xs text-[#FF5500] font-semibold uppercase tracking-wider">
            <FileCheck className="w-4 h-4" />
            <span>Terms of Use</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white">Terms of Use &amp; Estimation Disclaimer</h1>
          <p className="text-xs text-zinc-400">Effective Date: December 2026</p>
        </div>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-white">1. Service Nature &amp; Non-Binding Estimates</h2>
          <p>
            TruckSizer is a spatial modeling and estimating utility. All spatial models, vehicle interior clearances, cargo weight estimates, and box calculators are mathematical approximations based on typical commercial furniture sizes and standard loading practices.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-white">2. Vehicle Specifications</h2>
          <p>
            Vehicle specifications reflect standard US rental fleets (U-Haul, Budget, Penske). Real dimensions may vary slightly depending on manufacturing model year, rear roll-up door hardware, and cab configuration. When in doubt, rental companies and professional movers recommend reserving the next vehicle size up.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-white">3. Limitation of Liability</h2>
          <p>
            TruckSizer and its operators shall not be liable for any moving-day cargo overflows, rental vehicle shortages, pricing changes by third-party providers, or property damages arising from packing or loading practices.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-white">4. Privacy &amp; Contact</h2>
          <p>
            Your use of TruckSizer is also governed by our{' '}
            <Link href="/privacy" className="text-[#FF5500] hover:underline">
              Privacy Policy
            </Link>
            . Questions about these terms can be directed to{' '}
            <a href="mailto:support@trucksizer.com" className="text-[#FF5500] hover:underline">
              support@trucksizer.com
            </a>{' '}
            or via our{' '}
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
