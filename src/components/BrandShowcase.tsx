import React from 'react';
import { ArrowUpRight, Compass } from 'lucide-react';
import { BrandId, BrandInfo, Sneaker } from '../types/sneaker';
import { ResponsiveImg } from './ResponsiveImg';

interface BrandShowcaseProps {
  brands: BrandInfo[];
  sneakers: Sneaker[];
  activeBrand: BrandId | 'all';
  onSelectBrandInShowroom: (brand: BrandId) => void;
  onInspectSneaker: (sneaker: Sneaker) => void;
}

export const BrandShowcase: React.FC<BrandShowcaseProps> = ({
  brands,
  sneakers,
  activeBrand,
  onSelectBrandInShowroom,
  onInspectSneaker,
}) => {
  return (
    <section
      id="brands"
      className="relative border-t border-white/10 bg-[#0A0A0D] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.26em] text-zinc-400">
              <Compass className="h-3.5 w-3.5 text-white" />
              <span>Explore By Brand</span>
            </div>
            <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-white sm:text-5xl">
              Eight Brands · Five Pairs Each
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-zinc-400">
            Select any brand pavilion to filter its five curated models inside the SHOE BE DOO
            showroom, or click a lead silhouette to open its photography gallery.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
          {brands.map((brand) => {
            const featuredShoe = sneakers.find((s) => s.id === brand.featuredId);
            const brandCount = sneakers.filter((s) => s.brand === brand.id).length;
            const isSelected = activeBrand === brand.id;

            return (
              <div
                key={brand.id}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl border p-6 transition-colors duration-200 ${
                  isSelected
                    ? 'border-white bg-[#18181B]'
                    : 'border-white/12 bg-[#111114] hover:border-white/35'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="mb-2 block h-[2px] w-10 bg-white transition-all duration-300 group-hover:w-16" />
                      <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-white">
                        {brand.name}
                      </h3>
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400">
                        {brand.origin}
                      </span>
                    </div>

                    <span className="shrink-0 whitespace-nowrap rounded-full border border-white/15 bg-black/50 px-2.5 py-1 font-mono text-[10px] text-white">
                      {brandCount} Models
                    </span>
                  </div>

                  <p className="mt-4 font-serif text-lg italic text-zinc-200">
                    {brand.tagline}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                    {brand.summary}
                  </p>
                </div>

                {featuredShoe && (
                  <button
                    type="button"
                    onClick={() => onInspectSneaker(featuredShoe)}
                    className="mt-5 w-full cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-[#09090B] p-3 text-left transition-colors hover:border-white/40"
                  >
                    <div className="relative overflow-hidden rounded-xl">
                      <ResponsiveImg
                        originalPath={featuredShoe.image}
                        sizes="(max-width: 768px) 88vw, (max-width: 1280px) 42vw, 20vw"
                        width={480}
                        height={360}
                        alt={`${brand.name} ${featuredShoe.model}`}
                        className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="mt-2.5 flex items-center justify-between gap-2 text-xs">
                      <span className="truncate font-medium text-white">
                        {featuredShoe.model}
                      </span>
                      <span className="shrink-0 font-mono text-[10px] text-zinc-400">
                        {featuredShoe.modelCode}
                      </span>
                    </div>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => onSelectBrandInShowroom(brand.id)}
                  className="mt-5 flex w-full items-center justify-between rounded-full border border-white/15 bg-white/[0.04] px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-white transition-colors hover:bg-white hover:text-black"
                >
                  <span>View {brand.name} ({brandCount})</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
