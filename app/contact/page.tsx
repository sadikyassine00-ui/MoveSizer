import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Mail, Shield, Truck, Clock } from 'lucide-react';
import { absoluteUrl } from '@/lib/siteUrl';
import { GlobalFooter } from '@/components/layout/GlobalFooter';

export const metadata: Metadata = {
  title: 'Contact TruckSizer | Support & Fleet Data Inquiries',
  description:
    'Contact the TruckSizer team for calculator support, truck dimension corrections, or privacy requests via direct email.',
  alternates: {
    canonical: absoluteUrl('/contact'),
  },
  openGraph: {
    title: 'Contact TruckSizer | Support & Fleet Data Inquiries',
    description:
      'Contact the TruckSizer team for calculator support, truck dimension corrections, or privacy requests via direct email.',
    url: absoluteUrl('/contact'),
    type: 'website',
    siteName: 'TruckSizer',
  },
};

export default function ContactPage() {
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
            <Mail className="w-4 h-4" />
            <span>Contact Us</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Contact TruckSizer Support
          </h1>
          <p className="text-sm text-zinc-400">
            Reach us directly by email for technical support, truck specification updates, or data privacy requests.
          </p>
        </div>

        <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-5 rounded-lg border border-[#1F242F] bg-[#111318] space-y-3">
            <div className="flex items-center gap-2 text-white font-semibold">
              <Truck className="w-4 h-4 text-[#FF5500]" />
              <h2>General Support &amp; Corrections</h2>
            </div>
            <p className="text-xs text-zinc-400">
              Report a bug in the 2.5D visualizer, suggest a furniture preset, or flag an updated rental truck dimension.
            </p>
            <a
              href="mailto:support@trucksizer.com?subject=TruckSizer%20Support%20Inquiry"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md bg-[#FF5500] hover:bg-[#E04B00] text-white text-xs font-semibold transition-colors"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>support@trucksizer.com</span>
            </a>
          </div>

          <div className="p-5 rounded-lg border border-[#1F242F] bg-[#111318] space-y-3">
            <div className="flex items-center gap-2 text-white font-semibold">
              <Shield className="w-4 h-4 text-[#0066FF]" />
              <h2>Privacy &amp; Data Requests</h2>
            </div>
            <p className="text-xs text-zinc-400">
              Submit data access, deletion, or opt-out inquiries regarding quote requests, cookies, or analytics.
            </p>
            <a
              href="mailto:privacy@trucksizer.com?subject=TruckSizer%20Privacy%20Request"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md bg-[#181B22] hover:bg-[#222632] border border-[#2D3342] text-white text-xs font-semibold transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[#0066FF]" />
              <span>privacy@trucksizer.com</span>
            </a>
          </div>
        </section>

        <section className="p-5 rounded-lg border border-[#1F242F] bg-[#111318] space-y-3">
          <div className="flex items-center gap-2 text-white font-semibold">
            <Clock className="w-4 h-4 text-[#10B981]" />
            <h2>What to Include in Your Email</h2>
          </div>
          <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-zinc-300">
            <li>The page URL or truck size you were viewing (for example, 15ft U-Haul or 12ft Penske).</li>
            <li>Your browser and device type if you are reporting a layout or canvas rendering issue.</li>
            <li>For privacy deletion requests, the email address used when submitting a quote or load plan request.</li>
          </ul>
          <p className="text-xs text-zinc-400 pt-1">
            We review incoming support and privacy emails within 2 business days.
          </p>
        </section>
      </main>

      <GlobalFooter />
    </div>
  );
}
