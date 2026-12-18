import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, BookOpen, ArrowRight, Calculator, Clock } from 'lucide-react';
import { MOVING_GUIDES } from '@/lib/seo/guides';
import { absoluteUrl } from '@/lib/siteUrl';
import { GlobalFooter } from '@/components/layout/GlobalFooter';

export const metadata: Metadata = {
  title: 'Moving Truck Guides & Packing Checklists | TruckSizer',
  description:
    'Practical moving truck guides covering room-by-room volume estimation, U-Haul vs Penske vs Budget dimensions and fees, loading order, bridge clearances, and packing checklists.',
  alternates: {
    canonical: absoluteUrl('/guides'),
  },
  openGraph: {
    title: 'Moving Truck Guides & Packing Checklists | TruckSizer',
    description:
      'Practical moving truck guides covering volume estimation, fleet comparisons, loading order, bridge clearances, and packing checklists.',
    url: absoluteUrl('/guides'),
    type: 'website',
    siteName: 'TruckSizer',
  },
};

export default function GuidesHubPage() {
  return (
    <div className="min-h-screen bg-[#090A0C] text-[#F8F9FA] flex flex-col font-sans">
      <header className="h-14 border-b border-[#1F242F] bg-[#111318] px-4 sm:px-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/" className="flex items-center gap-2 text-white font-semibold text-base hover:opacity-90">
            <ArrowLeft className="w-4 h-4 text-zinc-400" />
            <span>TRUCK<span className="text-[#FF5500]">SIZER</span></span>
          </Link>
          <nav aria-label="Primary sections" className="hidden sm:flex items-center gap-4 text-xs text-zinc-400">
            <Link href="/" className="hover:text-white transition-colors">
              Calculator
            </Link>
            <Link href="/guides" className="text-white font-semibold">
              Guides
            </Link>
            <Link href="/how-we-calculate" className="hover:text-white transition-colors">
              Methodology
            </Link>
            <Link href="/about" className="hover:text-white transition-colors">
              About
            </Link>
          </nav>
        </div>

        <Link
          href="/"
          className="px-3 py-1.5 rounded-md bg-[#FF5500] hover:bg-[#E04B00] text-white text-xs font-semibold transition-colors flex items-center gap-1.5"
        >
          <Calculator className="w-3.5 h-3.5" />
          <span>Open Calculator</span>
        </Link>
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-8 py-10 space-y-10">
        <div className="space-y-3 border-b border-[#1F242F] pb-6">
          <div className="flex items-center gap-1.5 text-xs text-[#0066FF] font-semibold uppercase tracking-wider">
            <BookOpen className="w-4 h-4" />
            <span>Editorial Moving Guides</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Moving Truck Sizing, Loading, and Rental Cost Guides
          </h1>
          <p className="text-sm text-zinc-400 max-w-3xl leading-relaxed">
            Step-by-step operational guides for sizing a rental truck by room volume, comparing U-Haul, Penske, and Budget interior dimensions and fees, avoiding low-clearance roof strikes, and packing apartments efficiently.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {MOVING_GUIDES.map((guide) => (
            <article
              key={guide.slug}
              className="rounded-xl border border-[#1F242F] bg-[#111318] p-5 flex flex-col justify-between gap-4 hover:border-zinc-600 transition-colors"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                  <span className="px-2 py-0.5 rounded bg-[#0066FF]/15 text-[#60A5FA] border border-[#0066FF]/30 uppercase">
                    {guide.category}
                  </span>
                  <span className="text-zinc-400 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {guide.readTime}
                  </span>
                </div>

                <h2 className="text-base sm:text-lg font-bold text-white leading-snug">
                  <Link href={`/guides/${guide.slug}`} className="hover:text-[#FF5500] transition-colors">
                    {guide.title}
                  </Link>
                </h2>

                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                  {guide.summary}
                </p>
              </div>

              <div className="pt-3 border-t border-[#1F242F] flex items-center justify-between text-xs">
                <span className="text-zinc-500">{guide.publishedDate}</span>
                <Link
                  href={`/guides/${guide.slug}`}
                  className="inline-flex items-center gap-1 font-semibold text-[#FF5500] hover:underline"
                >
                  <span>Read Guide</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <section
          aria-labelledby="guides-faq-heading"
          className="space-y-4 pt-6 border-t border-[#1F242F]"
        >
          <h2 id="guides-faq-heading" className="text-lg font-bold text-white">
            Frequently Asked Questions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-xl border border-[#1F242F] bg-[#111318] p-4 space-y-1.5">
              <h3 className="text-sm font-semibold text-white">
                How should I use these guides with the TruckSizer calculator?
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Start by estimating your box counts and truck class in the 2.5D calculator, then use the loading, bridge clearance, and fee guides to avoid moving-day surprises.
              </p>
            </div>
            <div className="rounded-xl border border-[#1F242F] bg-[#111318] p-4 space-y-1.5">
              <h3 className="text-sm font-semibold text-white">
                Are truck dimensions and fees verified across providers?
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Yes. Dimensions reflect published US fleet specifications for U-Haul, Penske, and Budget cargo boxes, though exact specs can vary slightly by model year.
              </p>
            </div>
          </div>
        </section>
      </main>

      <GlobalFooter />
    </div>
  );
}
