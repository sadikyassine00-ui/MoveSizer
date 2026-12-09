'use client';

import React, { useState, useMemo, useCallback, useRef, useEffect } from 'react';
import { TRUCKS, TRUCK_ORDER, TruckId } from '@/lib/constants/trucks';
import { PRESETS, PresetId } from '@/lib/constants/presets';
import { calculateBoxRequirements, DensityLevel } from '@/lib/engine/boxCalculator';
import { calculateCapacity } from '@/lib/engine/capacityEngine';
import { packTruck, CustomItemInput, DrawableBlock } from '@/lib/engine/packEngine';
import { Header } from '@/components/layout/Header';
import { TruckCanvas } from '@/components/visualizer/TruckCanvas';
import { CapacityGauge } from '@/components/visualizer/CapacityGauge';
import { InventoryDrawer } from '@/components/ui/InventoryDrawer';
import { ConversionCard } from '@/components/ui/ConversionCard';
import { LoadManifestModal } from '@/components/ui/LoadManifestModal';
import { FooterInfoSection } from '@/components/layout/FooterInfoSection';
import { NavDrawer } from '@/components/layout/NavDrawer';
import { trackPresetSelected, trackDwellingSelected, trackEvent } from '@/lib/analytics/events';
import { Layers, FileText, ChevronUp, ChevronDown, CheckCircle2, AlertTriangle } from 'lucide-react';

interface AppShellProps {
  initialPreset?: PresetId;
  initialTruckId?: TruckId;
  truckSize?: TruckId | string;
  presetType?: PresetId | string;
  preloadedItems?: Record<string, number>;
  showFooter?: boolean;
}

function resolveTruckId(raw?: string): TruckId | undefined {
  if (!raw) return undefined;
  const clean = raw.toLowerCase().replace(/['"\s]/g, '');
  if (clean.includes('10') || clean.includes('12')) return '10ft';
  if (clean.includes('15') || clean.includes('16')) return '15ft';
  if (clean.includes('20') || clean.includes('22')) return '20ft';
  if (clean.includes('26')) return '26ft';
  return undefined;
}

function resolvePresetId(raw?: string): PresetId | undefined {
  if (!raw) return undefined;
  const clean = raw.toLowerCase();
  if (clean.includes('studio')) return 'studio';
  if (clean.includes('1') || clean.includes('2')) return '1-2_bed';
  if (clean.includes('3') || clean.includes('house')) return '3+_bed';
  return undefined;
}

export function AppShell({
  initialPreset = 'studio',
  initialTruckId,
  truckSize,
  presetType,
  preloadedItems,
  showFooter = true,
}: AppShellProps) {
  const effectivePreset: PresetId =
    resolvePresetId(presetType as string) || initialPreset || 'studio';
  const effectiveTruckId: TruckId =
    resolveTruckId(truckSize as string) ||
    initialTruckId ||
    PRESETS[effectivePreset]?.defaultTruck ||
    '10ft';

  const [selectedTruckId, setSelectedTruckId] = useState<TruckId>(effectiveTruckId);
  const [selectedPreset, setSelectedPreset] = useState<PresetId | null>(effectivePreset);
  const [bedrooms, setBedrooms] = useState<number>(PRESETS[effectivePreset]?.bedrooms || 0);
  const [occupants, setOccupants] = useState<number>(PRESETS[effectivePreset]?.occupants || 1);
  const [density, setDensity] = useState<DensityLevel>('standard');
  const [unitSystem, setUnitSystem] = useState<'imperial' | 'metric'>('imperial');

  const [inventory, setInventory] = useState<Record<string, number>>(() => {
    if (preloadedItems && Object.keys(preloadedItems).length > 0) {
      return { ...preloadedItems };
    }
    const p = PRESETS[effectivePreset] || PRESETS.studio;
    const boxCalc = calculateBoxRequirements({
      bedrooms: p.bedrooms,
      occupants: p.occupants,
      density: 'standard',
    });
    return {
      ...p.items,
      box_small: boxCalc.counts.small,
      box_medium: boxCalc.counts.medium,
      box_large: boxCalc.counts.large,
      box_wardrobe: boxCalc.counts.wardrobe,
    };
  });

  const [customItems, setCustomItems] = useState<CustomItemInput[]>([]);
  const [selectedBlock, setSelectedBlock] = useState<DrawableBlock | null>(null);

  // Mobile Bottom Sheet state
  const [mobileTab, setMobileTab] = useState<'inventory' | 'quote'>('inventory');
  const [isMobileSheetOpen, setIsMobileSheetOpen] = useState(true);

  // Modal & Drawer states
  const [isNavDrawerOpen, setIsNavDrawerOpen] = useState(false);
  const [isManifestOpen, setIsManifestOpen] = useState(false);

  const [manifestData, setManifestData] = useState<{
    leadId: string;
    originZip: string;
    destinationZip: string;
    moveDate: string;
  }>({
    leadId: 'TS-INITIAL',
    originZip: '—',
    destinationZip: '—',
    moveDate: 'Pending',
  });

  const handleSelectPreset = useCallback(
    (presetId: PresetId) => {
      const preset = PRESETS[presetId];
      if (!preset) return;

      setSelectedPreset(presetId);
      setSelectedTruckId(preset.defaultTruck);
      setBedrooms(preset.bedrooms);
      setOccupants(preset.occupants);

      const boxCalc = calculateBoxRequirements({
        bedrooms: preset.bedrooms,
        occupants: preset.occupants,
        density,
      });

      const newInventory = {
        ...preset.items,
        box_small: boxCalc.counts.small,
        box_medium: boxCalc.counts.medium,
        box_large: boxCalc.counts.large,
        box_wardrobe: boxCalc.counts.wardrobe,
      };

      setInventory(newInventory);
      setSelectedBlock(null);
      trackEvent('preset_selected', { preset_name: preset.name });
      trackPresetSelected(presetId, preset.defaultTruck);

      const targetTruck = TRUCKS[preset.defaultTruck];
      const cap = calculateCapacity(targetTruck, newInventory);
      trackDwellingSelected({
        dwelling: presetId,
        estimatedCuFt: cap.totalVolumeCuFt,
        truckSize: preset.defaultTruck,
      });
    },
    [density]
  );

  // Auto-hydrate state from URL query parameters (e.g. ?truck=15ft&preset=1-2_bed&items=...)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const search = new URLSearchParams(window.location.search);
      const urlTruck = search.get('truck') || search.get('truckSize') || search.get('size');
      const urlPreset = search.get('preset') || search.get('presetType') || search.get('load');
      const urlItems = search.get('items');
      const urlRef = search.get('ref');

      const parsedTruck = resolveTruckId(urlTruck || undefined);
      const parsedPreset = resolvePresetId(urlPreset || undefined);

      if (parsedPreset) {
        handleSelectPreset(parsedPreset);
      }
      if (parsedTruck) {
        setSelectedTruckId(parsedTruck);
      }
      if (urlItems) {
        try {
          const parsedInventory = JSON.parse(decodeURIComponent(urlItems));
          if (typeof parsedInventory === 'object' && parsedInventory !== null) {
            setInventory((prev) => ({
              ...prev,
              ...parsedInventory,
            }));
          }
        } catch {
          // safe fallback for malformed payload
        }
      }
      if (urlRef) {
        setManifestData((prev) => ({
          ...prev,
          leadId: urlRef,
        }));
      }
    } catch {
      // safe fallback for SSR
    }
  }, [handleSelectPreset]);

  const updateBoxEstimates = useCallback(
    (newBeds: number, newOccs: number, newDens: DensityLevel) => {
      const boxCalc = calculateBoxRequirements({
        bedrooms: newBeds,
        occupants: newOccs,
        density: newDens,
      });

      setInventory((prev) => ({
        ...prev,
        box_small: boxCalc.counts.small,
        box_medium: boxCalc.counts.medium,
        box_large: boxCalc.counts.large,
        box_wardrobe: boxCalc.counts.wardrobe,
      }));
    },
    []
  );

  const handleBedroomsChange = (newBeds: number) => {
    setBedrooms(newBeds);
    setSelectedPreset(null);
    updateBoxEstimates(newBeds, occupants, density);
  };

  const handleOccupantsChange = (newOccs: number) => {
    setOccupants(newOccs);
    setSelectedPreset(null);
    updateBoxEstimates(bedrooms, newOccs, density);
  };

  const handleDensityChange = (newDens: DensityLevel) => {
    setDensity(newDens);
    updateBoxEstimates(bedrooms, occupants, newDens);
  };

  const handleItemQuantityChange = (itemId: string, newQty: number) => {
    setSelectedPreset(null);
    setInventory((prev) => ({
      ...prev,
      [itemId]: newQty,
    }));
  };

  const handleAddCustomItem = (item: CustomItemInput) => {
    setCustomItems((prev) => [...prev, item]);
  };

  const handleRemoveCustomItem = (id: string) => {
    setCustomItems((prev) => prev.filter((it) => it.id !== id));
  };

  const handleReset = () => {
    handleSelectPreset('studio');
    setCustomItems([]);
    setSelectedBlock(null);
  };

  const currentTruck = TRUCKS[selectedTruckId];

  const packResult = useMemo(() => {
    return packTruck(currentTruck, inventory, customItems);
  }, [currentTruck, inventory, customItems]);

  const capacityResult = useMemo(() => {
    let customVol = 0;
    let customWt = 0;
    for (const c of customItems) {
      const vol = (c.length * c.width * c.height) / 1728;
      customVol += vol * c.quantity;
      customWt += (c.weightLbs ?? Math.round(vol * 8)) * c.quantity;
    }
    const baseCap = calculateCapacity(currentTruck, inventory);
    if (customItems.length === 0) return baseCap;
    return calculateCapacity(currentTruck, {
      totalVolumeCuFt: baseCap.totalVolumeCuFt + customVol,
      totalWeightLbs: baseCap.totalWeightLbs + customWt,
    });
  }, [currentTruck, inventory, customItems]);

  const volumeUtilization = useMemo(() => {
    return capacityResult.volumeUtilization ?? (
      capacityResult.usableCapacityCuFt > 0
        ? capacityResult.totalVolumeCuFt / capacityResult.usableCapacityCuFt
        : 0
    );
  }, [capacityResult]);

  const isVolumetricFit = volumeUtilization <= 1.0;

  const handleOpenManifestWithInfo = (info: {
    leadId: string;
    originZip: string;
    destinationZip: string;
    moveDate: string;
  }) => {
    setManifestData(info);
    setIsManifestOpen(true);
  };

  return (
    <div className="flex flex-col min-h-screen w-full bg-[#090A0C] text-[#F8F9FA] overflow-x-hidden font-sans">
      {/* 1. Global Micro-Header */}
      <Header
        selectedTruckId={selectedTruckId}
        onSelectTruckId={setSelectedTruckId}
        unitSystem={unitSystem}
        onToggleUnitSystem={() =>
          setUnitSystem((prev) => (prev === 'imperial' ? 'metric' : 'imperial'))
        }
        onReset={handleReset}
        onOpenNav={() => setIsNavDrawerOpen(true)}
      />

      {/* 2. Main Responsive Viewport */}
      {/* ================================================================= */}
      {/* DESKTOP VIEWPORT (≥ 1024px): 3-Column Layout with Inline Form     */}
      {/* ================================================================= */}
      <div className="hidden lg:flex h-[calc(100vh-3.5rem)] min-h-[600px] shrink-0 overflow-hidden">
        {/* Left Column (300px): Streamlined Inventory Drawer */}
        <div className="w-[300px] shrink-0 h-full overflow-hidden border-r border-[#1F242F] z-10">
          <InventoryDrawer
            selectedPreset={selectedPreset}
            onSelectPreset={handleSelectPreset}
            bedrooms={bedrooms}
            onBedroomsChange={handleBedroomsChange}
            occupants={occupants}
            onOccupantsChange={handleOccupantsChange}
            density={density}
            onDensityChange={handleDensityChange}
            inventory={inventory}
            onItemQuantityChange={handleItemQuantityChange}
            customItems={customItems}
            onAddCustomItem={handleAddCustomItem}
            onRemoveCustomItem={handleRemoveCustomItem}
          />
        </div>

        {/* Center Column (Flex-1): Panoramic 3D Canvas + Capacity HUD */}
        <main className="flex-1 flex flex-col h-full overflow-hidden bg-[#090A0C] relative">
          <div className="flex-1 relative w-full h-full min-h-[360px]">
            <TruckCanvas
              truck={currentTruck}
              blocks={packResult.blocks}
              selectedBlockId={selectedBlock?.id}
              onSelectBlock={setSelectedBlock}
            />

            {packResult.unpackedItems.length > 0 && (
              <div className="absolute bottom-4 left-4 z-20 max-w-sm p-3 rounded-md bg-[#16100C]/95 border border-[#F59E0B]/50 backdrop-blur-md text-xs text-white shadow-xl">
                <div className="flex items-center gap-1.5 font-semibold text-[#F59E0B] mb-1">
                  <AlertTriangle className="w-4 h-4 text-[#F59E0B] shrink-0" strokeWidth={1.75} />
                  <span>{packResult.unpackedItems.length} Item{packResult.unpackedItems.length > 1 ? 's' : ''} Could Not Fit</span>
                </div>
                <p className="text-[11px] text-zinc-300 leading-relaxed">
                  Cargo exceeds truck cargo bounds. Upgrade to a larger truck size to ensure all items fit.
                </p>
              </div>
            )}
          </div>

          {/* Bottom Capacity HUD */}
          <div className="p-3.5 bg-[#090A0C]/95 backdrop-blur border-t border-[#1F242F] shrink-0 z-10">
            <CapacityGauge
              capacityResult={capacityResult}
              unpackedCount={packResult.unpackedItems.length}
              onUpgradeTruck={(nextId) => setSelectedTruckId(nextId)}
            />
          </div>
        </main>

        {/* Right Column (320px / w-80): Move Summary & Rates Rail */}
        <aside className="w-80 shrink-0 h-full overflow-hidden bg-neutral-900 border-l border-neutral-800 z-10 hidden lg:flex flex-col">
          <ConversionCard
            truck={currentTruck}
            capacityResult={capacityResult}
            inventory={inventory}
            customItems={customItems}
            dwellingType={selectedPreset || 'custom'}
            onOpenManifest={handleOpenManifestWithInfo}
          />
        </aside>
      </div>

      {/* ================================================================= */}
      {/* MOBILE VIEWPORT (< 1024px): Responsive Canvas + Bottom Sheet      */}
      {/* ================================================================= */}
      <div className="flex lg:hidden flex-col h-[calc(100dvh-3.5rem)] w-full overflow-hidden relative">
        {/* Top: 2.5D Canvas (expands to flex-1 when bottom sheet is collapsed) */}
        <div
          className={`w-full bg-[#090A0C] relative shrink-0 border-b border-[#1F242F] transition-all duration-300 ${
            isMobileSheetOpen ? 'h-[44%] min-h-[220px]' : 'flex-1 min-h-[300px]'
          }`}
        >
          <TruckCanvas
            truck={currentTruck}
            blocks={packResult.blocks}
            selectedBlockId={selectedBlock?.id}
            onSelectBlock={setSelectedBlock}
          />
        </div>

        {/* Bottom: Swipeable/Tabbed Bottom Sheet */}
        <div
          className={`flex flex-col bg-[#111318] overflow-hidden transition-all duration-300 ${
            isMobileSheetOpen ? 'h-[56%]' : 'h-12 shrink-0'
          }`}
        >
          {/* Bottom Sheet Header Bar with Tabs */}
          <div className="h-12 border-b border-[#1F242F] bg-[#090A0C] px-3 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => {
                  setMobileTab('inventory');
                  setIsMobileSheetOpen(true);
                }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
                  mobileTab === 'inventory'
                    ? 'bg-[#1F242F] text-white'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>Inventory &amp; Presets</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setMobileTab('quote');
                  setIsMobileSheetOpen(true);
                }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                  mobileTab === 'quote'
                    ? 'bg-[#FF5500] text-white'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Get Rates &amp; Manifest</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => setIsMobileSheetOpen((prev) => !prev)}
              aria-label={isMobileSheetOpen ? 'Collapse cargo and rates drawer' : 'Expand cargo and rates drawer'}
              className="p-1.5 rounded-md text-zinc-400 hover:text-white hover:bg-[#1F242F]"
            >
              {isMobileSheetOpen ? (
                <ChevronDown className="w-4 h-4" />
              ) : (
                <ChevronUp className="w-4 h-4" />
              )}
            </button>
          </div>

          {/* Bottom Sheet Body */}
          {isMobileSheetOpen && (
            <div className="flex-1 overflow-y-auto">
              {mobileTab === 'inventory' ? (
                <div className="flex flex-col">
                  <div className="p-3 bg-[#090A0C] border-b border-[#1F242F]">
                    <CapacityGauge
                      capacityResult={capacityResult}
                      unpackedCount={packResult.unpackedItems.length}
                      onUpgradeTruck={(nextId) => setSelectedTruckId(nextId)}
                    />
                  </div>
                  <InventoryDrawer
                    selectedPreset={selectedPreset}
                    onSelectPreset={handleSelectPreset}
                    bedrooms={bedrooms}
                    onBedroomsChange={handleBedroomsChange}
                    occupants={occupants}
                    onOccupantsChange={handleOccupantsChange}
                    density={density}
                    onDensityChange={handleDensityChange}
                    inventory={inventory}
                    onItemQuantityChange={handleItemQuantityChange}
                    customItems={customItems}
                    onAddCustomItem={handleAddCustomItem}
                    onRemoveCustomItem={handleRemoveCustomItem}
                    className="border-r-0"
                  />
                </div>
              ) : (
                <ConversionCard
                  truck={currentTruck}
                  capacityResult={capacityResult}
                  inventory={inventory}
                  customItems={customItems}
                  dwellingType={selectedPreset || 'custom'}
                  onOpenManifest={handleOpenManifestWithInfo}
                  className="border-l-0"
                />
              )}
            </div>
          )}

          {/* Persistent Mobile Bottom Anchor (44px) */}
          <div
            onClick={() => {
              setMobileTab('quote');
              setIsMobileSheetOpen(true);
            }}
            className="h-11 p-2.5 bg-[#090A0C] border-t border-[#1F242F] flex items-center justify-between text-xs cursor-pointer hover:bg-[#111318] transition-colors shrink-0"
          >
            <div className="flex items-center gap-2">
              <span className="font-semibold text-[#10B981] tabular-nums font-mono">
                {capacityResult.fillPercentage}% Full
              </span>
              <span className="text-zinc-400 font-sans">({currentTruck.name})</span>
            </div>
            <span className="text-[#FF5500] font-semibold text-xs flex items-center gap-1">
              Check Local Rates →
            </span>
          </div>
        </div>
      </div>

      {/* 3. Below-Canvas Informational Section & Compliance */}
      {showFooter && <FooterInfoSection />}

      {/* 4. Load Manifest Modal */}
      <LoadManifestModal
        isOpen={isManifestOpen}
        onClose={() => setIsManifestOpen(false)}
        truck={currentTruck}
        capacityResult={capacityResult}
        inventory={inventory}
        customItems={customItems}
        leadId={manifestData.leadId}
        originZip={manifestData.originZip}
        destinationZip={manifestData.destinationZip}
        moveDate={manifestData.moveDate}
      />

      {/* 5. Slide-Over Site Directory & Guides Drawer */}
      <NavDrawer
        isOpen={isNavDrawerOpen}
        onClose={() => setIsNavDrawerOpen(false)}
      />
    </div>
  );
}
