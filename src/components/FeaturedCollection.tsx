import React from 'react';
import { ArrowUpRight, Flame, Sparkles } from 'lucide-react';
import { Sneaker } from '../types/sneaker';
import { ResponsiveImg } from './ResponsiveImg';

interface FeaturedCollectionProps {
  sneakers: Sneaker[];
  onSelectSneaker: (sneaker: Sneaker) => void;
}

export const FeaturedCollection: React.FC<FeaturedCollectionProps> = ({
  sneakers,
  onSelectSneaker,
}) => {
  const featured = sneakers.filter((s) => s.collections.includes('Featured')).slice(0, 3);
  const trending = sneakers.filter((s) => s.collections.includes('Trending')).slice(0, 4);

  return (
    <>
      {/* FEATURED SNEAKERS */}
      <section
        id="featured"
        className="relative border-t border-white/10 bg-[#0A0A0D] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.26em] text-zinc-400">
                <Sparkles className="h-3.5 w-3.5 text-white" />
                <span>SHOE BE DOO Highlights</span>
              </div>
              <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-white sm:text-5xl">
                Featured Sneakers
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-zinc-400">
              Key silhouettes on our center showroom plinths, selected for silhouette proportion,
              material contrast, and heritage design.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {featured[0] && (
              <div
                onClick={() => onSelectSneaker(featured[0])}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectSneaker(featured[0]);
                  }
                }}
                className="group relative cursor-pointer overflow-hidden rounded-3xl border border-white/15 bg-[#111114] p-6 transition-colors hover:border-white/40 sm:p-8 lg:col-span-7"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-300">
                    Lead Display · {featured[0].modelCode}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-400">
                    {featured[0].category}
                  </span>
                </div>

                <div className="relative my-6 overflow-hidden rounded-2xl bg-[#09090B]">
                  <ResponsiveImg
                    originalPath={featured[0].image}
                    preferFull={true}
                    sizes="(max-width: 1024px) 92vw, 52vw"
                    width={1000}
                    height={750}
                    alt={`${featured[0].brandName} ${featured[0].model}`}
                    className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-400">
                      {featured[0].brandName} · {featured[0].primaryColorName}
                    </span>
                    <h3 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
                      {featured[0].model}
                    </h3>
                    <p className="mt-2 max-w-lg text-sm text-zinc-400">
                      {featured[0].description}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-4">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/[0.05] text-white transition-colors group-hover:bg-white group-hover:text-black">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </div>
            )}

            <div className="flex flex-col gap-8 lg:col-span-5">
              {featured.slice(1, 3).map((item) => (
                <div
                  key={item.id}
                  onClick={() => onSelectSneaker(item)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectSneaker(item);
                    }
                  }}
                  className="group flex flex-1 cursor-pointer flex-col justify-between rounded-3xl border border-white/15 bg-[#111114] p-6 transition-colors hover:border-white/40"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-300">
                      {item.brandName} · {item.modelCode}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-400">
                      {item.category}
                    </span>
                  </div>

                  <div className="relative my-4 overflow-hidden rounded-2xl bg-[#09090B]">
                    <ResponsiveImg
                      originalPath={item.image}
                      sizes="(max-width: 1024px) 92vw, 36vw"
                      width={480}
                      height={360}
                      alt={`${item.brandName} ${item.model}`}
                      className="aspect-[16/9] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div className="flex items-end justify-between gap-4">
                    <div>
                      <h3 className="font-display text-xl font-bold text-white">
                        {item.model}
                      </h3>
                      <p className="mt-1 font-serif text-base italic text-zinc-400">
                        {item.subtitle}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.16em] text-white">
                      Inspect
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TRENDING COLLECTION */}
      <section className="relative border-t border-white/10 bg-[#09090B] py-20 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.26em] text-zinc-400">
                <Flame className="h-3.5 w-3.5 text-white" />
                <span>Popular On Display</span>
              </div>
              <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-white sm:text-4xl">
                Trending Collection
              </h2>
            </div>
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-zinc-400">
              Current Storefront Favorites
            </span>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {trending.map((item, idx) => (
              <div
                key={item.id}
                onClick={() => onSelectSneaker(item)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectSneaker(item);
                  }
                }}
                className={`group cursor-pointer ${idx % 2 === 1 ? 'lg:mt-8' : ''}`}
              >
                <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#111114] p-4 transition-colors duration-200 group-hover:border-white/40">
                  <div className="mb-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em]">
                    <span className="text-white">{item.brandName}</span>
                    <span className="text-zinc-400">{item.modelCode}</span>
                  </div>

                  <div className="relative overflow-hidden rounded-xl bg-[#09090B]">
                    <ResponsiveImg
                      originalPath={item.image}
                      sizes="(max-width: 640px) 90vw, (max-width: 1024px) 44vw, 22vw"
                      width={480}
                      height={360}
                      alt={`${item.brandName} ${item.model}`}
                      className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div className="mt-4 h-px w-full shelf-beam" />

                  <div className="mt-3 flex items-baseline justify-between gap-2">
                    <h3 className="truncate font-display text-lg font-semibold text-white">
                      {item.model}
                    </h3>
                    <span className="shrink-0 font-mono text-[10px] uppercase text-zinc-400">
                      {item.category}
                    </span>
                  </div>
                  <p className="mt-1 truncate text-xs text-zinc-400">{item.primaryColorName}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
