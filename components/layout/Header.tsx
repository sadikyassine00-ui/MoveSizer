'use client';

import React from 'react';
import Link from 'next/link';
import { TRUCKS, TRUCK_ORDER, TruckId } from '@/lib/constants/trucks';
import { Truck, RotateCcw, Menu, BookOpen } from 'lucide-react';

interface HeaderProps {
  selectedTruckId: TruckId;
  onSelectTruckId: (id: TruckId) => void;
  unitSystem: 'imperial' | 'metric';
  onToggleUnitSystem: () => void;
  onReset: () => void;
  onOpenNav?: () => void;
}

export function Header({
  selectedTruckId,
  onSelectTruckId,
  unitSystem,
  onToggleUnitSystem,
  onReset,
  onOpenNav,
}: HeaderProps) {
  return (
    <header className="h-14 border-b border-[#1F242F] bg-[#111318] px-3 sm:px-5 flex items-center justify-between shrink-0 z-30 select-none">
      {/* 1. Brand Logo */}
      <div className="flex items-center gap-2.5 shrink-0">
        <div className="p-1 rounded-md bg-[#FF5500] text-black shrink-0">
          <Truck className="w-4 h-4 text-white" strokeWidth={1.75} />
        </div>
        <span className="font-bold text-sm tracking-tight text-white">
          TRUCK<span className="text-[#FF5500]">SIZER</span>
        </span>
      </div>

      {/* 2. Core Functional Controls: Centered Truck Fleet Size Selector */}
      <div className="flex items-center justify-center">
        <div className="flex items-center gap-1 bg-[#090A0C] p-1 rounded-lg border border-[#1F242F]">
          {TRUCK_ORDER.map((tid) => {
            const trk = TRUCKS[tid];
            const isSelected = selectedTruckId === tid;
            return (
              <button
                key={tid}
                type="button"
                onClick={() => onSelectTruckId(tid)}
                aria-label={`Select ${trk.name}`}
                className={`px-2.5 sm:px-3 py-1 rounded-md text-xs font-mono tabular-nums transition-all ${
                  isSelected
                    ? 'bg-[#0066FF] text-white font-bold shadow-sm'
                    : 'text-zinc-300 hover:text-white hover:bg-white/10'
                }`}
              >
                {trk.name.split(' ')[0]}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Streamlined Utility Strip: Guides, Unit Toggle & Clear All */}
      <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
        <Link
          href="/guides"
          className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#090A0C] border border-[#1F242F] hover:border-zinc-500 text-xs font-medium text-zinc-300 hover:text-white transition-colors"
        >
          <BookOpen className="w-3.5 h-3.5 text-[#FF5500]" strokeWidth={1.5} />
          <span>Guides</span>
        </Link>

        {/* Unit Toggle: [Imperial / Metric] */}
        <button
          type="button"
          onClick={onToggleUnitSystem}
          className="hidden sm:block px-2.5 py-1 rounded-md bg-[#090A0C] border border-[#1F242F] hover:border-zinc-500 text-xs font-mono text-zinc-300 hover:text-white transition-colors"
          title={`Switch to ${unitSystem === 'imperial' ? 'metric' : 'imperial'} units`}
          aria-label={`Switch to ${unitSystem === 'imperial' ? 'metric' : 'imperial'} units`}
        >
          {unitSystem === 'imperial' ? 'Imperial' : 'Metric'}
        </button>

        {/* Reset Button: [Clear All] */}
        <button
          type="button"
          onClick={onReset}
          className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#090A0C] border border-[#1F242F] hover:border-zinc-500 text-xs font-medium text-zinc-300 hover:text-white transition-colors"
          title="Clear all inventory and reset to defaults"
          aria-label="Clear all inventory and reset to defaults"
        >
          <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.5} />
          <span className="hidden sm:inline">Clear All</span>
        </button>

        {/* Site Directory Trigger */}
        {onOpenNav && (
          <button
            type="button"
            onClick={onOpenNav}
            className="p-1.5 rounded-md bg-[#090A0C] border border-[#1F242F] hover:border-zinc-500 text-zinc-300 hover:text-white transition-colors"
            title="Open Site Directory"
            aria-label="Open Site Directory"
          >
            <Menu className="w-4 h-4" strokeWidth={1.5} />
          </button>
        )}
      </div>
    </header>
  );
}
