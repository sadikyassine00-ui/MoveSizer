import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export interface RelatedLinkItem {
  href: string;
  label: string;
  hint?: string;
}

interface RelatedLinksProps {
  title?: string;
  links: RelatedLinkItem[];
  className?: string;
}

export default function RelatedLinks({
  title = 'Keep planning',
  links,
  className = '',
}: RelatedLinksProps) {
  if (!links.length) return null;

  return (
    <section
      aria-label={title}
      className={`rounded-xl border border-[#1F242F] bg-[#111318] p-4 sm:p-5 space-y-3 ${className}`}
    >
      <h2 className="text-xs font-mono font-semibold uppercase tracking-wider text-zinc-400">
        {title}
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {links.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="flex items-center justify-between gap-3 rounded-lg border border-[#1F242F] bg-[#161922] hover:border-[#FF5500]/50 px-3.5 py-2.5 transition-all group"
          >
            <div className="min-w-0">
              <div className="text-xs font-bold text-white group-hover:text-[#FF5500] transition-colors truncate">
                {item.label}
              </div>
              {item.hint && (
                <div className="text-[11px] text-zinc-400 truncate mt-0.5">{item.hint}</div>
              )}
            </div>
            <ArrowRight className="w-3.5 h-3.5 text-zinc-500 group-hover:text-[#FF5500] shrink-0 transition-colors" />
          </Link>
        ))}
      </div>
    </section>
  );
}
