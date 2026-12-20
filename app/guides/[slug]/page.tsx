import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowLeft,
  BookOpen,
  Calculator,
  CheckSquare,
  ChevronRight,
  Clock,
  HelpCircle,
  Home,
} from 'lucide-react';
import { getGuideBySlug, getAllGuideSlugs, MOVING_GUIDES } from '@/lib/seo/guides';
import { SITE_URL, absoluteUrl } from '@/lib/siteUrl';
import { GlobalFooter } from '@/components/layout/GlobalFooter';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllGuideSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) return {};

  const canonicalUrl = absoluteUrl(`/guides/${slug}`);

  return {
    title: guide.metaTitle,
    description: guide.metaDescription,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: guide.metaTitle,
      description: guide.metaDescription,
      url: canonicalUrl,
      type: 'article',
      siteName: 'TruckSizer',
    },
    twitter: {
      card: 'summary_large_image',
      title: guide.metaTitle,
      description: guide.metaDescription,
    },
  };
}

export default async function GuideDetailPage({ params }: Props) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) {
    notFound();
  }

  const canonicalUrl = absoluteUrl(`/guides/${slug}`);
  const otherGuides = MOVING_GUIDES.filter((g) => g.slug !== slug);

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: guide.title,
    description: guide.metaDescription,
    url: canonicalUrl,
    author: {
      '@type': 'Organization',
      name: 'TruckSizer Editorial Team',
      url: SITE_URL,
    },
    publisher: {
      '@type': 'Organization',
      name: 'TruckSizer',
      url: SITE_URL,
    },
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: guide.faq.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <div className="min-h-screen bg-[#090A0C] text-[#F8F9FA] flex flex-col font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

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
          </nav>
        </div>

        <Link
          href={guide.relatedCalculatorHref}
          className="px-3 py-1.5 rounded-md bg-[#FF5500] hover:bg-[#E04B00] text-white text-xs font-semibold transition-colors flex items-center gap-1.5"
        >
          <Calculator className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">{guide.relatedCalculatorLabel}</span>
          <span className="sm:hidden">Calculator</span>
        </Link>
      </header>

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-8 py-8 sm:py-10 space-y-10">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-zinc-400 flex-wrap">
          <Link href="/" className="hover:text-white flex items-center gap-1">
            <Home className="w-3.5 h-3.5" />
            <span>Home</span>
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-zinc-600" />
          <Link href="/guides" className="hover:text-white">
            Guides
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-zinc-600" />
          <span className="text-zinc-200 truncate">{guide.category}</span>
        </nav>

        {/* Article Header */}
        <div className="space-y-3 border-b border-[#1F242F] pb-6">
          <div className="flex items-center gap-3 text-xs font-mono">
            <span className="px-2 py-0.5 rounded bg-[#0066FF]/15 text-[#60A5FA] border border-[#0066FF]/30 uppercase">
              {guide.category}
            </span>
            <span className="text-zinc-400 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {guide.readTime}
            </span>
            <span className="text-zinc-500">{guide.publishedDate}</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight leading-tight">
            {guide.title}
          </h1>

          <p className="text-xs text-zinc-400">
            By <span className="text-zinc-200 font-medium">TruckSizer Editorial Team</span>
          </p>

          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
            {guide.summary}
          </p>
        </div>

        {/* Guide Sections */}
        <article className="space-y-9">
          {guide.sections.map((section) => (
            <section key={section.id} id={section.id} className="space-y-4">
              <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                {section.heading}
              </h2>

              {section.paragraphs.map((paragraph, pIdx) => (
                <p key={pIdx} className="text-sm text-zinc-300 leading-relaxed">
                  {paragraph}
                </p>
              ))}

              {section.table && (
                <div className="overflow-x-auto rounded-lg border border-[#1F242F] bg-[#111318]">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-[#1F242F] bg-[#0B0D12] text-zinc-400 uppercase text-[11px]">
                        {section.table.headers.map((header) => (
                          <th key={header} className="p-3 font-semibold">
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#1F242F] text-zinc-300">
                      {section.table.rows.map((row, rIdx) => (
                        <tr key={rIdx}>
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={cIdx === 0 ? 'p-3 font-semibold text-white' : 'p-3'}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {section.bullets && (
                <ul className="list-disc pl-5 space-y-2 text-sm text-zinc-300">
                  {section.bullets.map((item, bIdx) => (
                    <li key={bIdx} className="leading-relaxed">
                      {item}
                    </li>
                  ))}
                </ul>
              )}

              {section.checklist && (
                <div className="rounded-xl border border-[#1F242F] bg-[#111318] p-4 sm:p-5 space-y-2.5">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#10B981]">
                    <CheckSquare className="w-4 h-4" />
                    <span>Actionable Checklist</span>
                  </div>
                  <ul className="space-y-2 text-xs sm:text-sm text-zinc-300">
                    {section.checklist.map((item, cIdx) => (
                      <li key={cIdx} className="flex items-start gap-2.5">
                        <span className="mt-1 w-3.5 h-3.5 rounded border border-zinc-600 shrink-0" />
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
          ))}
        </article>

        {/* Related Calculator Callout */}
        <div className="p-5 rounded-xl border border-[#1F242F] bg-[#111318] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="text-xs font-mono uppercase text-[#FF5500] font-semibold">
              Interactive Tool
            </div>
            <h2 className="text-base font-bold text-white">
              Test Your Exact Inventory in the 2.5D Visualizer
            </h2>
            <p className="text-xs text-zinc-400">
              Model your furniture, boxes, and 18% safety buffer before reserving a truck.
            </p>
          </div>
          <Link
            href={guide.relatedCalculatorHref}
            className="shrink-0 px-4 py-2.5 rounded-lg bg-[#FF5500] hover:bg-[#E04B00] text-white text-xs font-bold uppercase tracking-wider transition-colors text-center"
          >
            {guide.relatedCalculatorLabel}
          </Link>
        </div>

        {/* More Guides */}
        <section aria-labelledby="more-guides-heading" className="space-y-3 pt-4 border-t border-[#1F242F]">
          <h2 id="more-guides-heading" className="text-base font-bold text-white flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-[#0066FF]" />
            <span>More Moving Guides</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {otherGuides.map((g) => (
              <Link
                key={g.slug}
                href={`/guides/${g.slug}`}
                className="p-3.5 rounded-lg border border-[#1F242F] bg-[#111318] hover:border-zinc-600 transition-colors block space-y-1"
              >
                <div className="text-[11px] font-mono text-[#60A5FA] uppercase">{g.category}</div>
                <div className="text-xs font-semibold text-white leading-snug">{g.title}</div>
              </Link>
            ))}
          </div>
        </section>

        {/* Frequently Asked Questions Directly Above Global Footer */}
        <section aria-labelledby="guide-faq-heading" className="space-y-4 pt-4 border-t border-[#1F242F]">
          <h2 id="guide-faq-heading" className="text-lg font-bold text-white flex items-center gap-2">
            <HelpCircle className="w-4 h-4 text-[#0066FF]" />
            <span>Frequently Asked Questions</span>
          </h2>
          <div className="space-y-3">
            {guide.faq.map((item) => (
              <div key={item.question} className="rounded-xl border border-[#1F242F] bg-[#111318] p-4 space-y-1.5">
                <h3 className="text-sm font-semibold text-white">{item.question}</h3>
                <p className="text-xs text-zinc-400 leading-relaxed">{item.answer}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <GlobalFooter />
    </div>
  );
}
