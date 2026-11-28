import React from 'react';
import { LayoutGrid, Rows3 } from 'lucide-react';
import { BrandId, BrandInfo, CollectionTag, SneakerCategory } from '../types/sneaker';

interface BrandFilterProps {
  brands: BrandInfo[];
  selectedBrand: BrandId | 'all';
  onSelectBrand: (brand: BrandId | 'all') => void;
  selectedCategory: SneakerCategory;
  onSelectCategory: (cat: SneakerCategory) => void;
  selectedCollection: CollectionTag | 'All';
  onSelectCollection: (col: CollectionTag | 'All') => void;
  viewLayout: 'racks' | 'grid';
  onChangeViewLayout: (layout: 'racks' | 'grid') => void;
  resultCount: number;
}

const CATEGORIES: SneakerCategory[] = [
  'All',
  'Basketball',
  'Running',
  'Lifestyle',
  'Heritage',
  'Court',
];

const COLLECTIONS: (CollectionTag | 'All')[] = [
  'All',
  'Featured',
  'Trending',
  'New Arrivals',
  'Limited Edition',
];

export const BrandFilter: React.FC<BrandFilterProps> = ({
  brands,
  selectedBrand,
  onSelectBrand,
  selectedCategory,
  onSelectCategory,
  selectedCollection,
  onSelectCollection,
  viewLayout,
  onChangeViewLayout,
  resultCount,
}) => {
  return (
    <div className="space-y-5">
      {/* Brand Filter Pills & Layout Switch */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onSelectBrand('all')}
            className={`rounded-full px-4 py-2 text-xs font-medium uppercase tracking-[0.16em] transition-colors ${
              selectedBrand === 'all'
                ? 'bg-white text-black font-semibold'
                : 'border border-white/15 bg-[#111114] text-zinc-400 hover:border-white/40 hover:text-white'
            }`}
          >
            All Brands (40)
          </button>

          {brands.map((b) => {
            const active = selectedBrand === b.id;
            return (
              <button
                key={b.id}
                type="button"
                onClick={() => onSelectBrand(b.id)}
                className={`rounded-full px-4 py-2 text-xs font-medium uppercase tracking-[0.16em] transition-colors ${
                  active
                    ? 'bg-white text-black font-semibold'
                    : 'border border-white/15 bg-[#111114] text-zinc-400 hover:border-white/40 hover:text-white'
                }`}
              >
                {b.name}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-400">
            Showing <strong className="text-white">{resultCount}</strong> Models
          </span>

          <div className="inline-flex rounded-full border border-white/15 bg-[#111114] p-1">
            <button
              type="button"
              onClick={() => onChangeViewLayout('racks')}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors ${
                viewLayout === 'racks'
                  ? 'bg-white font-semibold text-black'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <Rows3 className="h-3 w-3" />
              Racks
            </button>
            <button
              type="button"
              onClick={() => onChangeViewLayout('grid')}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors ${
                viewLayout === 'grid'
                  ? 'bg-white font-semibold text-black'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <LayoutGrid className="h-3 w-3" />
              Wall Grid
            </button>
          </div>
        </div>
      </div>

      {/* Category & Collection Filters */}
      <div className="flex flex-col justify-between gap-4 border-y border-white/10 py-3.5 md:flex-row md:items-center">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-2 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-400">
            Category:
          </span>
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => onSelectCategory(cat)}
                className={`rounded-lg px-3 py-1.5 text-xs transition-colors ${
                  active
                    ? 'bg-white font-semibold text-black'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-2 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-400">
            Collection:
          </span>
          {COLLECTIONS.map((col) => {
            const active = selectedCollection === col;
            return (
              <button
                key={col}
                type="button"
                onClick={() => onSelectCollection(col)}
                className={`rounded-lg px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors ${
                  active
                    ? 'border border-white bg-white/15 text-white'
                    : 'border border-transparent text-zinc-400 hover:text-white'
                }`}
              >
                {col}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
