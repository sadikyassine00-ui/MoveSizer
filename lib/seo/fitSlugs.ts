import type { TruckId } from '@/lib/constants/trucks';

export interface FitSlugEntry {
  slug: string;
  itemId: string;
  truckId: TruckId;
}

export const FIT_SLUG_ENTRIES: FitSlugEntry[] = [
  { slug: 'king-mattress-in-10ft-truck', itemId: 'king_bed', truckId: '10ft' },
  { slug: 'queen-bed-in-10ft-truck', itemId: 'queen_bed', truckId: '10ft' },
  { slug: 'sectional-sofa-in-15ft-truck', itemId: 'sofa_3seat', truckId: '15ft' },
  { slug: '3-seat-sofa-in-10ft-truck', itemId: 'sofa_3seat', truckId: '10ft' },
  { slug: 'dining-table-in-10ft-truck', itemId: 'dining_table', truckId: '10ft' },
  { slug: 'dresser-in-10ft-truck', itemId: 'dresser_6drawer', truckId: '10ft' },
  { slug: 'wardrobe-box-in-10ft-truck', itemId: 'box_wardrobe', truckId: '10ft' },
  { slug: 'king-mattress-in-15ft-truck', itemId: 'king_bed', truckId: '15ft' },
  { slug: 'queen-bed-in-15ft-truck', itemId: 'queen_bed', truckId: '15ft' },
  { slug: 'sofa-in-20ft-truck', itemId: 'sofa_3seat', truckId: '20ft' },
];

export const KNOWN_FIT_SLUGS: string[] = FIT_SLUG_ENTRIES.map((e) => e.slug);

export const FIT_SLUG_MAP: Record<string, { itemId: string; truckId: TruckId }> = Object.fromEntries(
  FIT_SLUG_ENTRIES.map((e) => [e.slug, { itemId: e.itemId, truckId: e.truckId }])
);
