import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Sneaker } from '../types/sneaker';
import { SneakerProduct } from './SneakerProduct';

interface SneakerRackProps {
  floorLabel: string;
  rackTitle: string;
  rackSubtitle: string;
  sneakers: Sneaker[];
  onSelectSneaker: (sneaker: Sneaker) => void;
}

export const SneakerRack: React.FC<SneakerRackProps> = ({
  floorLabel,
  rackTitle,
  rackSubtitle,
  sneakers,
  onSelectSneaker,
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollByAmount = (direction: 'left' | 'right') => {
    if (!scrollRef.current) return;
    const distance = Math.min(scrollRef.current.clientWidth * 0.78, 680);
    scrollRef.current.scrollBy({
      left: direction === 'left' ? -distance : distance,
      behavior: 'smooth',
    });
  };

  if (sneakers.length === 0) return null;

  return (
    <div className="relative py-8 sm:py-10">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-zinc-400">
            {floorLabel}
          </span>
          <div className="mt-1 flex flex-wrap items-baseline gap-3">
            <h3 className="font-display text-xl font-semibold tracking-tight text-white sm:text-2xl">
              {rackTitle}
            </h3>
            <span className="text-xs text-zinc-400">{rackSubtitle}</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="mr-2 hidden font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400 sm:inline">
            {sneakers.length} On Shelf
          </span>
          <button
            type="button"
            onClick={() => scrollByAmount('left')}
            aria-label={`Scroll ${rackTitle} left`}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#111114] text-white transition-colors hover:border-white"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollByAmount('right')}
            aria-label={`Scroll ${rackTitle} right`}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#111114] text-white transition-colors hover:border-white"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-20 hidden w-8 bg-gradient-to-r from-[#09090B] to-transparent sm:block" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-20 hidden w-12 bg-gradient-to-l from-[#09090B] to-transparent sm:block" />

        <div
          ref={scrollRef}
          className="no-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 pt-2 sm:gap-9 lg:gap-12"
        >
          {sneakers.map((sneaker) => (
            <div key={sneaker.id} className="snap-start">
              <SneakerProduct sneaker={sneaker} onSelect={onSelectSneaker} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
