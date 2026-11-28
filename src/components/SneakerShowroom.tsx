import React, { useMemo, useState } from 'react';
import { SlidersHorizontal, RotateCcw } from 'lucide-react';
import { BrandId, CollectionTag, Sneaker, SneakerCategory } from '../types/sneaker';
import { BRANDS } from '../data/brands';
import { BrandFilter } from './BrandFilter';
import { SneakerRack } from './SneakerRack';
import { SneakerProduct } from './SneakerProduct';

interface SneakerShowroomProps {
  sneakers: Sneaker[];
  selectedBrand: BrandId | 'all';
  onSelectBrand: (brand: BrandId | 'all') => void;
  selectedCategory: SneakerCategory;
  onSelectCategory: (cat: SneakerCategory) => void;
  selectedCollection: CollectionTag | 'All';
  onSelectCollection: (col: CollectionTag | 'All') => void;
  onSelectSneaker: (sneaker: Sneaker) => void;
}

export const SneakerShowroom: React.FC<SneakerShowroomProps> = ({
  sneakers,
  selectedBrand,
  onSelectBrand,
  selectedCategory,
  onSelectCategory,
  selectedCollection,
  onSelectCollection,
  onSelectSneaker,
}) => {
  const [viewLayout, setViewLayout] = useState<'racks' | 'grid'>('racks');
  const [showAllGrid, setShowAllGrid] = useState(false);

  const filtered = useMemo(() => {
    return sneakers.filter((s) => {
      if (selectedBrand !== 'all' && s.brand !== selectedBrand) return false;
      if (selectedCategory !== 'All' && s.category !== selectedCategory) return false;
      if (selectedCollection !== 'All' && !s.collections.includes(selectedCollection)) return false;
      return true;
    });
  }, [sneakers, selectedBrand, selectedCategory, selectedCollection]);

  const floor1 = useMemo(() => filtered.filter((s) => s.rackFloor === 1), [filtered]);
  const floor2 = useMemo(() => filtered.filter((s) => s.rackFloor === 2), [filtered]);
  const floor3 = useMemo(() => filtered.filter((s) => s.rackFloor === 3), [filtered]);

  const activeBrandInfo = useMemo(
    () => BRANDS.find((b) => b.id === selectedBrand) ?? null,
    [selectedBrand]
  );

  const resetFilters = () => {
    onSelectBrand('all');
    onSelectCategory('All');
    onSelectCollection('All');
  };

  const visibleGridItems =
    showAllGrid || selectedBrand !== 'all' ? filtered : filtered.slice(0, 12);

  return (
    <section
      id="showroom"
      className="relative border-t border-white/10 bg-[#09090B] py-20 sm:py-28"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] opacity-40"
        style={{
          background:
            'radial-gradient(ellipse 70% 40% at 50% 0%, rgba(255,255,255,0.07) 0%, transparent 75%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.26em] text-zinc-400">
              <SlidersHorizontal className="h-3.5 w-3.5 text-white" />
              <span>SHOE BE DOO Display Wall</span>
            </div>
            <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-white sm:text-5xl">
              The Illuminated Showroom
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-zinc-400">
            {activeBrandInfo
              ? `${activeBrandInfo.name} — ${activeBrandInfo.summary}`
              : 'Browse 40 sneakers across 8 iconic brands arranged on illuminated black-and-white display shelves. Switch between horizontal racks or the wall grid.'}
          </p>
        </div>

        <BrandFilter
          brands={BRANDS}
          selectedBrand={selectedBrand}
          onSelectBrand={(b) => {
            onSelectBrand(b);
            setShowAllGrid(false);
          }}
          selectedCategory={selectedCategory}
          onSelectCategory={onSelectCategory}
          selectedCollection={selectedCollection}
          onSelectCollection={onSelectCollection}
          viewLayout={viewLayout}
          onChangeViewLayout={setViewLayout}
          resultCount={filtered.length}
        />

        {filtered.length === 0 ? (
          <div className="my-16 flex flex-col items-center justify-center rounded-3xl border border-white/10 bg-[#111114] px-6 py-20 text-center">
            <p className="font-display text-xl font-semibold text-white">
              No sneakers match this filter combination.
            </p>
            <p className="mt-2 max-w-md text-sm text-zinc-400">
              Reset the active filters to view all 40 models across the SHOE BE DOO showroom.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-black transition-colors hover:bg-zinc-200"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Filters
            </button>
          </div>
        ) : viewLayout === 'grid' ? (
          <div className="mt-10">
            <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {visibleGridItems.map((sneaker) => (
                <SneakerProduct
                  key={sneaker.id}
                  sneaker={sneaker}
                  onSelect={onSelectSneaker}
                  fullWidth
                />
              ))}
            </div>
            {!showAllGrid && selectedBrand === 'all' && filtered.length > 12 && (
              <div className="mt-12 flex justify-center">
                <button
                  type="button"
                  onClick={() => setShowAllGrid(true)}
                  className="rounded-full border border-white/20 bg-[#111114] px-8 py-3 font-mono text-xs uppercase tracking-[0.18em] text-white transition-colors hover:border-white hover:bg-white hover:text-black"
                >
                  Load All {filtered.length} Showroom Sneakers
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="mt-8 divide-y divide-white/[0.06]">
            <SneakerRack
              floorLabel="Shelf 01 · Flagship & Lead Models"
              rackTitle="Headliner Silhouettes"
              rackSubtitle="Primary basketball, terrace, and signature runners"
              sneakers={floor1}
              onSelectSneaker={onSelectSneaker}
            />
            {selectedBrand !== 'all' || selectedCategory !== 'All' || selectedCollection !== 'All' ? (
              <>
                <SneakerRack
                  floorLabel="Shelf 02 · Performance & Retro Runners"
                  rackTitle="Running & Heritage Rack"
                  rackSubtitle="Mesh trainers, suede classics, and vulcanized staples"
                  sneakers={floor2}
                  onSelectSneaker={onSelectSneaker}
                />
                <SneakerRack
                  floorLabel="Shelf 03 · Archive & Collector Wall"
                  rackTitle="Court & Studio Shelf"
                  rackSubtitle="Monochrome leathers, canvas lows, and limited colorways"
                  sneakers={floor3}
                  onSelectSneaker={onSelectSneaker}
                />
              </>
            ) : (
              <div style={{ contentVisibility: 'auto', containIntrinsicSize: '0 920px' }}>
                <SneakerRack
                  floorLabel="Shelf 02 · Performance & Retro Runners"
                  rackTitle="Running & Heritage Rack"
                  rackSubtitle="Mesh trainers, suede classics, and vulcanized staples"
                  sneakers={floor2}
                  onSelectSneaker={onSelectSneaker}
                />
                <SneakerRack
                  floorLabel="Shelf 03 · Archive & Collector Wall"
                  rackTitle="Court & Studio Shelf"
                  rackSubtitle="Monochrome leathers, canvas lows, and limited colorways"
                  sneakers={floor3}
                  onSelectSneaker={onSelectSneaker}
                />
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};
