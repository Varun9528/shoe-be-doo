import React from 'react';
import { ArrowDownRight, Eye } from 'lucide-react';
import { Sneaker } from '../types/sneaker';
import { ResponsiveImg } from './ResponsiveImg';

interface HeroSectionProps {
  heroSneaker: Sneaker;
  onExplore: () => void;
  onInspectHero: (sneaker: Sneaker) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  heroSneaker,
  onExplore,
  onInspectHero,
}) => {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-[#09090B] pt-24 pb-16 sm:pt-28"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 65% 52% at 64% 38%, rgba(255,255,255,0.08) 0%, rgba(201,179,140,0.04) 36%, rgba(9,9,11,0.97) 78%)',
        }}
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#09090B] to-transparent" />

      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-12">
        {/* Left Column */}
        <div className="order-2 relative z-20 flex flex-col items-start lg:order-1 lg:col-span-6">
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-[#111114] px-4 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-white" />
            <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-zinc-200">
              SHOE BE DOO · 8 Brands · 40 Silhouettes
            </span>
          </div>

          <h1 className="w-full font-display text-[clamp(1.85rem,4.1vw,3.9rem)] font-bold uppercase leading-[0.98] tracking-[-0.03em] text-white">
            STEP INTO THE{' '}
            <span className="block text-zinc-300">EXTRAORDINARY.</span>
          </h1>

          <p className="mt-5 max-w-xl font-serif text-xl italic leading-relaxed text-zinc-200 sm:text-2xl">
            Discover iconic sneakers. Experience every detail.
          </p>

          <p className="mt-3 max-w-lg text-sm leading-relaxed text-zinc-400 sm:text-base">
            Welcome to the digital showroom of SHOE BE DOO. Browse forty curated sneakers across
            eight footwear brands on illuminated black-and-white gallery shelves.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={onExplore}
              className="group inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-black transition-colors hover:bg-zinc-200"
            >
              <span>EXPLORE COLLECTION</span>
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={() => onInspectHero(heroSneaker)}
              className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-[#111114] px-6 py-4 text-xs font-medium uppercase tracking-[0.18em] text-white transition-colors hover:border-white"
            >
              <Eye className="h-4 w-4" />
              <span>Inspect Featured Pair</span>
            </button>
          </div>

          <div className="mt-10 grid w-full max-w-lg grid-cols-3 gap-6 border-t border-white/10 pt-6">
            <div>
              <span className="block font-display text-2xl font-bold text-white">40</span>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400">
                Unique Models
              </span>
            </div>
            <div>
              <span className="block font-display text-2xl font-bold text-white">08</span>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400">
                Footwear Brands
              </span>
            </div>
            <div>
              <span className="block font-display text-2xl font-bold text-white">05</span>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400">
                Pairs Per Brand
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: Hero Sneaker Showcase */}
        <div className="order-1 relative flex items-center justify-center lg:order-2 lg:col-span-6">
          <div className="absolute left-2 top-4 z-20 hidden rounded-xl border border-white/15 bg-[#111114]/95 px-4 py-3 sm:block">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-400">
              {heroSneaker.brandName} · {heroSneaker.modelCode}
            </span>
            <p className="mt-1 font-display text-sm font-semibold text-white">
              {heroSneaker.model}
            </p>
            <p className="font-mono text-[11px] text-zinc-300">
              {heroSneaker.category} · {heroSneaker.primaryColorName}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onInspectHero(heroSneaker)}
            className="group relative w-full max-w-[580px] cursor-pointer text-left focus:outline-none"
            aria-label={`Inspect ${heroSneaker.brandName} ${heroSneaker.model}`}
          >
            <div className="relative">
              <ResponsiveImg
                originalPath={heroSneaker.image}
                preferFull={true}
                sizes="(max-width: 1024px) 92vw, 580px"
                width={1000}
                height={750}
                loading="eager"
                fetchPriority="high"
                decoding="sync"
                alt={`${heroSneaker.brandName} ${heroSneaker.model}`}
                className="relative z-10 mx-auto aspect-[4/3] w-full rounded-3xl object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-10 rounded-3xl"
                style={{
                  background:
                    'radial-gradient(ellipse 80% 76% at 50% 48%, transparent 52%, #09090B 98%)',
                }}
              />
            </div>

            <div className="mx-auto mt-2 h-px w-4/5 shelf-beam" />
            <div className="mx-auto mt-1 h-5 w-3/5 rounded-full bg-black/90 blur-xl" />

            <div className="mt-3 text-center font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-400 transition-colors group-hover:text-white">
              Click sneaker to view gallery
            </div>
          </button>
        </div>
      </div>
    </section>
  );
};
