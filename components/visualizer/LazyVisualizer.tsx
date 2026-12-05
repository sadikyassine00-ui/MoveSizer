'use client';

import dynamic from 'next/dynamic';
import type { TruckId } from '@/lib/constants/trucks';
import type { PresetId } from '@/lib/constants/presets';

export interface LazyVisualizerProps {
  truckId?: TruckId;
  presetId?: PresetId;
  truckSize?: TruckId | string;
  presetType?: PresetId | string;
  preloadedItems?: Record<string, number>;
  className?: string;
  badgeLabel?: string;
}

const ProgrammaticVisualizer = dynamic(
  () => import('@/components/visualizer/ProgrammaticVisualizer'),
  {
    ssr: false,
    loading: () => (
      <div className="rounded-xl border border-[#1F242F] bg-[#111318] overflow-hidden shadow-xl">
        <div className="px-4 py-2.5 bg-[#151820] border-b border-[#1F242F] flex items-center justify-between">
          <div className="h-3.5 w-48 rounded bg-[#1F242F] animate-pulse" />
          <div className="h-3.5 w-28 rounded bg-[#1F242F] animate-pulse" />
        </div>
        <div className="h-[380px] sm:h-[440px] w-full bg-[#090A0C] flex items-center justify-center">
          <span className="text-xs font-mono text-zinc-500">Loading 2.5D Cargo Visualizer...</span>
        </div>
      </div>
    ),
  }
);

export default function LazyVisualizer(props: LazyVisualizerProps) {
  return <ProgrammaticVisualizer {...props} />;
}
