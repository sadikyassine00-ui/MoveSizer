'use client';

import React from 'react';
import { Package, ExternalLink, ShieldCheck } from 'lucide-react';
import { trackSupplyCtaClicked } from '@/lib/analytics/events';
import AffiliateDisclosure from './AffiliateDisclosure';

export type SupplyContext = 'mattress' | 'sofa' | 'table' | 'dresser' | 'truck' | 'general';

interface SupplyItem {
  id: string;
  label: string;
  sublabel: string;
  query: string;
}

const CONTEXT_SUPPLIES: Record<SupplyContext, { title: string; subtitle: string; items: SupplyItem[] }> = {
  mattress: {
    title: 'Protect Your Mattress in Transit',
    subtitle: 'Heavy-duty bags and ratchet straps prevent tears and moisture damage when stood on edge.',
    items: [
      { id: 'mattress_bag', label: 'Heavy-Duty Mattress Bag (6-Mil)', sublabel: 'Waterproof & tear-resistant', query: 'heavy+duty+mattress+moving+bag+6+mil' },
      { id: 'ratchet_straps', label: 'Ratchet Tie-Down Straps (4-Pack)', sublabel: 'Lock mattress to side wall rail', query: 'ratchet+straps+heavy+duty+moving+truck' },
    ],
  },
  sofa: {
    title: 'Protect Your Sofa During Vertical Loading',
    subtitle: 'Stretch wrap and quilted moving blankets keep upholstery clean when stood upright against the bulkhead.',
    items: [
      { id: 'sofa_cover', label: 'Heavy-Duty Sofa Moving Cover', sublabel: 'Full-length dust & tear shield', query: 'plastic+sofa+moving+cover+heavy+duty' },
      { id: 'moving_blankets', label: 'Quilted Moving Blankets (6-Pack)', sublabel: '72"×80" padded protection', query: 'quilted+moving+blankets+72x80' },
    ],
  },
  table: {
    title: 'Protect Tabletops & Wood Finishes',
    subtitle: 'Pad corners and wrap bundled legs before strapping flat along the side wall.',
    items: [
      { id: 'moving_blankets', label: 'Quilted Moving Blankets (6-Pack)', sublabel: 'Prevent scratches & gouges', query: 'quilted+moving+blankets+72x80' },
      { id: 'stretch_wrap', label: 'Industrial Stretch Wrap (80 Gauge)', sublabel: 'Bundle table legs & hardware', query: 'moving+stretch+wrap+roll+with+handles' },
    ],
  },
  dresser: {
    title: 'Secure Drawers & Heavy Case Goods',
    subtitle: 'Wrap drawers shut and strap heavy dressers flat on the floor deck.',
    items: [
      { id: 'stretch_wrap', label: 'Industrial Stretch Wrap (80 Gauge)', sublabel: 'Keep drawers closed without tape residue', query: 'moving+stretch+wrap+roll+with+handles' },
      { id: 'furniture_dolly', label: '4-Wheel Hardwood Furniture Dolly', sublabel: '1,000 lb capacity', query: 'hardwood+furniture+dolly+1000+lb' },
    ],
  },
  truck: {
    title: 'Essential Moving Day Load-Out Kit',
    subtitle: 'Commercial-grade boxes, ratchet straps, and moving blankets sized for a clean tier stack.',
    items: [
      { id: 'box_kit', label: 'Heavy-Duty Moving Box & Tape Kit', sublabel: 'Uniform sizes for floor-to-ceiling tiers', query: 'heavy+duty+moving+box+kit+with+tape' },
      { id: 'ratchet_straps', label: 'Ratchet Straps + Moving Blankets', sublabel: 'Secure walls & protect furniture', query: 'moving+blankets+and+ratchet+straps+kit' },
    ],
  },
  general: {
    title: 'Recommended Moving Supplies',
    subtitle: 'Essential protection and tie-down gear for safe truck loading.',
    items: [
      { id: 'box_kit', label: 'Heavy-Duty Moving Box Kit', sublabel: 'Uniform corrugated cartons', query: 'heavy+duty+moving+box+kit+with+tape' },
      { id: 'moving_blankets', label: 'Quilted Moving Blankets + Straps', sublabel: 'Prevent shifting in transit', query: 'moving+blankets+and+ratchet+straps+kit' },
    ],
  },
};

function getAmazonTag(): string | undefined {
  const tag = process.env.NEXT_PUBLIC_AMAZON_TAG?.trim();
  return tag || undefined;
}

function buildAmazonUrl(query: string, tag: string): string {
  return `https://www.amazon.com/s?k=${query}&tag=${encodeURIComponent(tag)}`;
}

export interface SupplyCtaCardProps {
  context?: SupplyContext;
  placement: string;
  heading?: string;
  className?: string;
}

export default function SupplyCtaCard({
  context = 'general',
  placement,
  heading,
  className = '',
}: SupplyCtaCardProps) {
  const config = CONTEXT_SUPPLIES[context] || CONTEXT_SUPPLIES.general;
  const amazonTag = getAmazonTag();

  return (
    <div
      className={`rounded-xl border border-[#1F242F] bg-gradient-to-br from-[#13161F] to-[#0E1017] p-5 shadow-lg ${className}`}
    >
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-xl bg-[#FF9900]/15 border border-[#FF9900]/30 flex items-center justify-center shrink-0">
          <Package className="w-5 h-5 text-[#FF9900]" />
        </div>
        <div>
          <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase text-[#FF9900] font-semibold tracking-wider">
            <ShieldCheck className="w-3 h-3" />
            <span>{heading || config.title}</span>
          </div>
          <p className="text-xs text-[#9CA3AF] mt-1 leading-relaxed">{config.subtitle}</p>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
        {config.items.map((item) =>
          amazonTag ? (
            <a
              key={item.id}
              href={buildAmazonUrl(item.query, amazonTag)}
              target="_blank"
              rel="sponsored nofollow noopener noreferrer"
              onClick={() => trackSupplyCtaClicked(placement, item.id)}
              className="flex items-center justify-between gap-3 rounded-lg border border-[#262B38] bg-[#181B22] hover:border-[#FF9900]/60 hover:bg-[#1E222B] px-3.5 py-2.5 transition-all group"
            >
              <div className="min-w-0">
                <div className="text-xs font-bold text-white group-hover:text-[#FF9900] transition-colors truncate">
                  {item.label}
                </div>
                <div className="text-[11px] text-[#9CA3AF] truncate">{item.sublabel}</div>
              </div>
              <ExternalLink className="w-3.5 h-3.5 text-[#FF9900] shrink-0" />
            </a>
          ) : (
            <div
              key={item.id}
              className="flex items-center justify-between gap-3 rounded-lg border border-[#262B38] bg-[#181B22] px-3.5 py-2.5"
            >
              <div className="min-w-0">
                <div className="text-xs font-bold text-white truncate">{item.label}</div>
                <div className="text-[11px] text-[#9CA3AF] truncate">{item.sublabel}</div>
              </div>
            </div>
          )
        )}
      </div>

      {amazonTag && (
        <div className="mt-3">
          <AffiliateDisclosure />
        </div>
      )}
    </div>
  );
}
