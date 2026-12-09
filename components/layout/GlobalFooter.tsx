import React from 'react';
import Link from 'next/link';
import { ShieldCheck } from 'lucide-react';
import { FooterDirectory } from '@/components/layout/FooterDirectory';

export function GlobalFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#1F242F] bg-[#0B0D12] text-zinc-300 py-10 px-4 sm:px-8 font-sans">
      <div className="max-w-6xl mx-auto space-y-8">
        <FooterDirectory />

        <div className="p-4 rounded-md bg-[#090A0C] border border-[#1F242F] space-y-2.5">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#FF5500]" />
            <h2 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
              Volumetric Modeling &amp; Safety Buffer Compliance Notice
            </h2>
          </div>

          <p className="text-xs text-zinc-400 leading-relaxed">
            <strong>Notice:</strong> All calculations, spatial models, and box counts are mathematical estimates based on standard furniture dimensions and professional loading practices. Vehicle specifications reflect standard US rental fleets (U-Haul, Budget, Penske). When between truck sizes, rental providers always recommend reserving the larger vehicle.
          </p>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-[#1F242F] text-xs text-zinc-400">
            <nav aria-label="Legal and trust links" className="flex flex-wrap items-center gap-4">
              <Link href="/about" className="text-zinc-300 hover:text-white transition-colors underline-offset-2 hover:underline">
                About
              </Link>
              <Link href="/contact" className="text-zinc-300 hover:text-white transition-colors underline-offset-2 hover:underline">
                Contact
              </Link>
              <Link href="/privacy" className="text-zinc-300 hover:text-white transition-colors underline-offset-2 hover:underline">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-zinc-300 hover:text-white transition-colors underline-offset-2 hover:underline">
                Terms of Use
              </Link>
              <Link href="/how-we-calculate" className="text-zinc-300 hover:text-white transition-colors underline-offset-2 hover:underline">
                How We Calculate
              </Link>
            </nav>
            <div className="text-zinc-400">
              &copy; {currentYear} TruckSizer. All rights reserved.
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
