import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { TRUCKS, TruckId } from '@/lib/constants/trucks';
import { ITEMS, ItemDefinition } from '@/lib/constants/items';
import { packTruck } from '@/lib/engine/packEngine';
import { TruckCanvas } from '@/components/visualizer/TruckCanvas';
import { GlobalFooter } from '@/components/layout/GlobalFooter';
import SupplyCtaCard, { type SupplyContext } from '@/components/cro/SupplyCtaCard';
import RelatedLinks, { type RelatedLinkItem } from '@/components/seo/RelatedLinks';
import TrackedPlannerLink from '@/components/seo/TrackedPlannerLink';
import { FIT_SLUG_ENTRIES, FIT_SLUG_MAP, KNOWN_FIT_SLUGS } from '@/lib/seo/fitSlugs';
import { fitMeta } from '@/lib/seo/titles';
import { SITE_URL, absoluteUrl } from '@/lib/siteUrl';
import { CheckCircle2, XCircle, ArrowRight, Truck, ArrowLeft } from 'lucide-react';

interface Props {
  params: Promise<{ slug: string }>;
}

interface FitAnalysis {
  item: ItemDefinition;
  truckId: TruckId;
  fits: boolean;
  verdict: string;
  explanation: string;
  orientationText: string;
}

function parseSlug(slug: string): FitAnalysis | null {
  const match = FIT_SLUG_MAP[slug];
  if (!match) return null;

  const item = ITEMS[match.itemId];
  const truck = TRUCKS[match.truckId];
  if (!item || !truck) return null;

  const { length, width, height } = item.dimensions;

  const fitsLength = length <= truck.length;
  const fitsWidth = width <= truck.width;
  const diagonalRoom = Math.sqrt(truck.width * truck.width + truck.height * truck.height);
  const fitsHeight = height <= truck.height || height <= diagonalRoom * 0.95;

  const fits = fitsLength && fitsWidth && fitsHeight;

  let orientationText = 'stood on edge along the side wall';
  if (item.zone === 'bulkhead') {
    orientationText = 'stood vertically against the front bulkhead';
  } else if (item.zone === 'floor') {
    orientationText = 'placed flat on the floor deck';
  } else if (item.zone === 'attic') {
    orientationText = "placed securely in Mom's Attic";
  }

  const verdict = fits
    ? `YES: A ${item.name} fits in a ${truck.name} ${orientationText}`
    : `NO: A ${item.name} exceeds the interior clearance of a ${truck.name}`;

  const explanation = fits
    ? `The ${item.name} requires ${length}″ length, ${width}″ width, and ${height}″ height. The ${truck.name} provides ${truck.length}″ × ${truck.width}″ × ${truck.height}″ interior space, providing ample clearance when loaded professionally.`
    : `The ${item.name} dimensions (${length}″L × ${width}″W × ${height}″H) exceed the safe interior clearances of the ${truck.name}. We recommend upgrading to a larger vehicle.`;

  return {
    item,
    truckId: match.truckId,
    fits,
    verdict,
    explanation,
    orientationText,
  };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const analysis = parseSlug(slug);

  if (!analysis) {
    return { title: 'Will It Fit? | TruckSizer' };
  }

  const cleanItemMap: Record<string, string> = {
    king_bed: 'King Mattress',
    queen_bed: 'Queen Bed',
    sofa_3seat: '3-Seat Sofa',
    loveseat: 'Loveseat',
    dining_table: 'Dining Table',
    dresser_6drawer: '6-Drawer Dresser',
    box_wardrobe: 'Wardrobe Box',
  };

  const brandTruckMap: Record<TruckId, string> = {
    '10ft': "U-Haul 10'",
    '15ft': "U-Haul 15'",
    '20ft': "U-Haul 20'",
    '26ft': "U-Haul 26'",
  };

  const itemName = cleanItemMap[analysis.item.id] || analysis.item.name.replace(/\s*\([^)]*\)/g, '').trim();
  const truckLabel = brandTruckMap[analysis.truckId] || `${analysis.truckId} Truck`;

  const { title, description } = fitMeta(itemName, truckLabel);
  const canonicalUrl = absoluteUrl(`/will-it-fit/${slug}`);

  return {
    title,
    description,
    robots: {
      index: false,
      follow: true,
    },
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      type: 'article',
      siteName: 'TruckSizer',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  };
}

export async function generateStaticParams() {
  return KNOWN_FIT_SLUGS.map((slug) => ({ slug }));
}

export default async function WillItFitPage({ params }: Props) {
  const { slug } = await params;
  const analysis = parseSlug(slug);
  const baseUrl = SITE_URL;

  if (!analysis) {
    notFound();
  }

  const { item, truckId, fits, verdict, explanation, orientationText } = analysis;
  const truck = TRUCKS[truckId];

  // Pack the single item into the truck for visualizer
  const inventory: Record<string, number> = { [item.id]: 1 };
  const packResult = packTruck(truck, inventory, []);

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: `Will a ${item.name} fit in a ${truck.name}?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: verdict,
        },
      },
      {
        '@type': 'Question',
        name: `How should a ${item.name} be loaded into a ${truck.name}?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: `Professional commercial movers recommend loading the ${item.name} ${orientationText}. Always secure with heavy-duty ratchet tie-down straps against side wall rails or the front bulkhead.`,
        },
      },
      {
        '@type': 'Question',
        name: `What are the interior dimensions of a ${truck.name}?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: `A ${truck.name} features interior dimensions of ${truck.length}″ length × ${truck.width}″ width × ${truck.height}″ height, offering ${truck.volumeCuFt} gross cubic feet (${Math.round(truck.volumeCuFt * 0.82)} cu ft usable volume with 18% safety buffer) and up to ${truck.maxPayloadLbs.toLocaleString()} lbs payload capacity.`,
        },
      },
    ],
  };

  const breadcrumbsJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: baseUrl,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Will It Fit?',
        item: `${baseUrl}/will-it-fit/${slug}`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: `${item.name} in ${truck.name}`,
        item: `${baseUrl}/will-it-fit/${slug}`,
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#090A0C] text-[#F8F9FA] flex flex-col font-sans overflow-x-hidden w-full max-w-full">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsJsonLd) }}
      />

      {/* Header */}
      <header className="h-14 border-b border-[#1F242F] bg-[#111318] px-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 text-white font-semibold text-base hover:opacity-90">
          <ArrowLeft className="w-4 h-4 text-zinc-400" />
          <span>TRUCK<span className="text-[#FF5500]">SIZER</span></span>
        </Link>
        <TrackedPlannerLink
          href={`/?truck=${truckId}`}
          placement="will-it-fit-header"
          truckId={truckId}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FF5500] hover:bg-[#E04B00] text-white text-xs font-semibold transition-colors"
        >
          <span>Calculate Full Move</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </TrackedPlannerLink>
      </header>

      {/* Hero Section */}
      <main className="flex-1 max-w-5xl w-full mx-auto p-4 sm:p-8 space-y-5">
        {/* Bold Verdict Hero Badge */}
        <div
          className={`p-4 rounded-md border ${
            fits
              ? 'bg-[#10B981]/10 border-[#10B981]/40 text-emerald-300'
              : 'bg-[#EF4444]/10 border-[#EF4444]/40 text-red-300'
          } space-y-2`}
        >
          <div className="flex items-center gap-2.5">
            {fits ? (
              <CheckCircle2 className="w-5 h-5 text-[#10B981] shrink-0" strokeWidth={1.75} />
            ) : (
              <XCircle className="w-5 h-5 text-[#EF4444] shrink-0" strokeWidth={1.75} />
            )}
            <h1 className="text-base sm:text-lg font-bold text-white tracking-tight">
              {verdict}
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-zinc-300 pl-7 leading-relaxed">
            {explanation}
          </p>
        </div>

        {/* 2.5D Interactive Truck Cross-Section */}
        <div className="rounded-md border border-[#1F242F] bg-[#111318] overflow-hidden">
          <div className="p-3 bg-[#090A0C] border-b border-[#1F242F] flex items-center justify-between text-xs text-zinc-400">
            <span className="font-semibold text-white flex items-center gap-1.5">
              <Truck className="w-4 h-4 text-[#0066FF]" strokeWidth={1.5} />
              2.5D Load Orientation: {item.name} inside {truck.name}
            </span>
            <span className="text-[11px] text-zinc-500 font-mono">30° Isometric Cutaway</span>
          </div>

          <div className="h-[420px] w-full">
            <TruckCanvas
              truck={truck}
              blocks={packResult.blocks}
            />
          </div>
        </div>

        {/* Dimension & Spatial Comparison Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          {/* Item Specs */}
          <div className="p-3.5 rounded-md bg-[#111318] border border-[#1F242F] space-y-3">
            <h2 className="font-semibold text-white uppercase text-[11px] tracking-wider text-zinc-400">
              {item.name} Dimensions
            </h2>
            <div className="space-y-2 font-mono">
              <div className="flex justify-between border-b border-[#1F242F] pb-1.5">
                <span className="text-zinc-500 font-sans">Packed Length:</span>
                <span className="text-white tabular-nums">{item.dimensions.length}″</span>
              </div>
              <div className="flex justify-between border-b border-[#1F242F] pb-1.5">
                <span className="text-zinc-500 font-sans">Packed Width:</span>
                <span className="text-white tabular-nums">{item.dimensions.width}″</span>
              </div>
              <div className="flex justify-between border-b border-[#1F242F] pb-1.5">
                <span className="text-zinc-500 font-sans">Packed Height:</span>
                <span className="text-white tabular-nums">{item.dimensions.height}″</span>
              </div>
              <div className="flex justify-between border-b border-[#1F242F] pb-1.5">
                <span className="text-zinc-500 font-sans">Item Volume:</span>
                <span className="text-[#0066FF] font-semibold tabular-nums">{item.volumeCuFt} cu ft</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500 font-sans">Estimated Weight:</span>
                <span className="text-white tabular-nums">~{item.weightLbs} lbs</span>
              </div>
            </div>
          </div>

          {/* Truck Clearance Specs */}
          <div className="p-3.5 rounded-md bg-[#111318] border border-[#1F242F] space-y-3">
            <h2 className="font-semibold text-white uppercase text-[11px] tracking-wider text-zinc-400">
              {truck.name} Interior Clearances
            </h2>
            <div className="space-y-2 font-mono">
              <div className="flex justify-between border-b border-[#1F242F] pb-1.5">
                <span className="text-zinc-500 font-sans">Interior Length:</span>
                <span className="text-white tabular-nums">{truck.length}″ ({(truck.length / 12).toFixed(1)}′)</span>
              </div>
              <div className="flex justify-between border-b border-[#1F242F] pb-1.5">
                <span className="text-zinc-500 font-sans">Interior Width:</span>
                <span className="text-white tabular-nums">{truck.width}″</span>
              </div>
              <div className="flex justify-between border-b border-[#1F242F] pb-1.5">
                <span className="text-zinc-500 font-sans">Interior Height:</span>
                <span className="text-white tabular-nums">{truck.height}″</span>
              </div>
              <div className="flex justify-between border-b border-[#1F242F] pb-1.5">
                <span className="text-zinc-500 font-sans">Usable Volume (18% buffer):</span>
                <span className="text-[#10B981] font-semibold tabular-nums">
                  {Math.round(truck.volumeCuFt * 0.82)} cu ft
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500 font-sans">Max Payload:</span>
                <span className="text-white tabular-nums">{truck.maxPayloadLbs.toLocaleString()} lbs</span>
              </div>
            </div>
          </div>
        </div>

        {/* Contextual Supply & Tie-Down CTA */}
        {(() => {
          const ctx: SupplyContext =
            /mattress|bed/.test(slug) ? 'mattress' :
            /sofa|couch|sectional/.test(slug) ? 'sofa' :
            /table/.test(slug) ? 'table' :
            /dresser|wardrobe/.test(slug) ? 'dresser' : 'general';

          const cleanItemName = item.name.replace(/\s*\([^)]*\)/g, '').trim();

          const dimensionsSlugMap: Record<TruckId, string> = {
            '10ft': '/dimensions/10ft-uhaul-specs',
            '15ft': '/dimensions/15ft-uhaul-specs',
            '20ft': '/dimensions/20ft-uhaul-specs',
            '26ft': '/dimensions/26ft-uhaul-specs',
          };

          const formatFitLabel = (entrySlug: string) =>
            entrySlug
              .split('-')
              .map((w) => (w === 'in' ? 'in' : w.charAt(0).toUpperCase() + w.slice(1)))
              .join(' ');

          const sameItemOtherTrucks: RelatedLinkItem[] = FIT_SLUG_ENTRIES
            .filter((e) => e.itemId === item.id && e.slug !== slug)
            .map((e) => ({
              href: `/will-it-fit/${e.slug}`,
              label: formatFitLabel(e.slug),
              hint: `Check ${cleanItemName} fit in ${e.truckId} truck`,
            }));

          const otherItemsSameTruck: RelatedLinkItem[] = FIT_SLUG_ENTRIES
            .filter((e) => e.truckId === truckId && e.slug !== slug)
            .slice(0, 4)
            .map((e) => ({
              href: `/will-it-fit/${e.slug}`,
              label: formatFitLabel(e.slug),
              hint: `Fit check for ${truck.name}`,
            }));

          return (
            <>
              <SupplyCtaCard
                context={ctx}
                placement="will-it-fit-mid"
                heading={`Moving a ${cleanItemName}?`}
              />
              <RelatedLinks
                title="Keep planning"
                links={[
                  {
                    href: dimensionsSlugMap[truckId] || '/dimensions/box-truck',
                    label: `${truck.name} full dimensions`,
                    hint: 'Interior size, door opening, cubic feet',
                  },
                  {
                    href: `/?truck=${truckId}`,
                    label: 'Plan your whole move',
                    hint: 'Test the full load in the planner',
                  },
                  ...sameItemOtherTrucks,
                  ...otherItemsSameTruck,
                ]}
              />
            </>
          );
        })()}

        {/* Bottom CTA Card */}
        <div className="p-4 rounded-md bg-[#111318] border border-[#1F242F] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h2 className="text-sm font-semibold text-white">Planning a full household move?</h2>
            <p className="text-xs text-zinc-400 mt-0.5">
              Input your complete furniture and box inventory into the interactive 2.5D visualizer to calculate vehicle fit.
            </p>
          </div>
          <TrackedPlannerLink
            href={`/?truck=${truckId}`}
            placement="will-it-fit-bottom"
            truckId={truckId}
            className="shrink-0 px-3.5 py-2 rounded-md bg-[#FF5500] hover:bg-[#E04B00] text-white text-xs font-semibold tracking-wide uppercase transition-colors"
          >
            Launch Sizing Workspace
          </TrackedPlannerLink>
        </div>

        {/* Frequently Asked Questions Directly Above Footer */}
        <section aria-labelledby="will-it-fit-faq-heading" className="space-y-4 pt-4 border-t border-[#1F242F]">
          <h2 id="will-it-fit-faq-heading" className="text-lg font-bold text-white tracking-tight">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {faqJsonLd.mainEntity.map((faq) => (
              <div key={faq.name} className="rounded-xl border border-[#1F242F] bg-[#111318] p-4 space-y-1.5">
                <h3 className="text-sm font-semibold text-white">{faq.name}</h3>
                <p className="text-xs text-zinc-400 leading-relaxed">{faq.acceptedAnswer.text}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <GlobalFooter />
    </div>
  );
}
