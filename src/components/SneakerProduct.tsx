import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Sneaker } from '../types/sneaker';
import { ResponsiveImg } from './ResponsiveImg';

interface SneakerProductProps {
  sneaker: Sneaker;
  onSelect: (sneaker: Sneaker) => void;
  fullWidth?: boolean;
}

export const SneakerProduct: React.FC<SneakerProductProps> = ({
  sneaker,
  onSelect,
  fullWidth = false,
}) => {
  return (
    <article
      className={`group relative flex flex-col justify-end pt-5 ${
        fullWidth ? 'w-full' : 'w-[270px] shrink-0 sm:w-[305px] lg:w-[320px]'
      }`}
    >
      <button
        type="button"
        onClick={() => onSelect(sneaker)}
        aria-label={`Inspect ${sneaker.brandName} ${sneaker.model}`}
        className="flex w-full cursor-pointer flex-col justify-end text-left focus:outline-none focus-visible:ring-1 focus-visible:ring-white"
      >
      {/* Top Metadata Line: Brand & Model Code (Zero Prices) */}
      <div className="relative z-10 mb-2 flex items-center justify-between px-2">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white">
          {sneaker.brandName}
        </span>
        <span className="font-mono text-[10px] text-zinc-400">{sneaker.modelCode}</span>
      </div>

      {/* Sneaker Photograph over Illuminated Shelf Line */}
      <div className="relative z-10 flex flex-col items-center">
        <div className="relative w-full px-2 transition-transform duration-300 group-hover:-translate-y-2 group-hover:scale-[1.02]">
          <ResponsiveImg
            originalPath={sneaker.image}
            sizes="(max-width: 640px) 270px, 320px"
            width={480}
            height={360}
            alt={`${sneaker.brandName} ${sneaker.model}`}
            className="mx-auto aspect-[4/3] w-full rounded-2xl object-cover"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 mx-2 rounded-2xl"
            style={{
              background:
                'radial-gradient(ellipse 80% 75% at 50% 48%, transparent 52%, #09090B 98%)',
            }}
          />
        </div>

        <div className="mt-2 h-2 w-2/3 rounded-full bg-black/70 opacity-75 transition-opacity duration-300 group-hover:opacity-100" />

        <div className="relative mt-1 w-full">
          <div className="h-[2px] w-full shelf-beam opacity-75 transition-opacity duration-300 group-hover:bg-white group-hover:opacity-100" />
          <div className="h-2 w-full bg-gradient-to-b from-white/[0.04] to-transparent" />
        </div>
      </div>

      {/* Caption Under Shelf: Model, Colorway, Category & View Details */}
      <div className="relative z-10 mt-3 flex items-end justify-between gap-3 px-2">
        <div className="min-w-0">
          <h3 className="truncate font-display text-base font-semibold tracking-tight text-white transition-colors group-hover:text-zinc-200 sm:text-lg">
            {sneaker.model}
          </h3>
          <div className="mt-1 flex items-center gap-2 text-xs text-zinc-400">
            <span
              className="inline-block h-2 w-2 shrink-0 rounded-full border border-white/30"
              style={{ backgroundColor: sneaker.colors[0]?.hex ?? '#FFFFFF' }}
            />
            <span className="truncate">{sneaker.primaryColorName}</span>
          </div>
        </div>

        <div className="flex shrink-0 flex-col items-end">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-400">
            {sneaker.category}
          </span>
          <span className="mt-1 inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.16em] text-white opacity-70 transition-opacity duration-200 group-hover:opacity-100">
            VIEW
            <ArrowUpRight className="h-3 w-3" />
          </span>
        </div>
      </div>
      </button>
    </article>
  );
};
