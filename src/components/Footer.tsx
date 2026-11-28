import React from 'react';
import { ArrowUp } from 'lucide-react';
import { BRANDS } from '../data/brands';
import { BrandId } from '../types/sneaker';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onSelectBrand: (brand: BrandId) => void;
  onOpenSocial: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onSelectBrand,
  onOpenSocial,
}) => {
  return (
    <footer className="border-t border-white/10 bg-[#050507] py-16">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-md border border-white/25 bg-black">
                <span className="font-display text-[10px] font-extrabold text-white">SBD</span>
              </div>
              <span className="font-display text-lg font-extrabold tracking-[0.18em] text-white">
                SHOE BE DOO
              </span>
            </div>
            <p className="mt-4 max-w-sm text-xs leading-relaxed text-zinc-400">
              SHOE BE DOO digital sneaker showroom — curated black-and-white footwear showcase
              featuring 40 sneakers across 8 brands. Brand trademarks belong to their respective
              owners; this is an independent showcase frontend.
            </p>
          </div>

          <div className="md:col-span-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-white">
              Showroom Navigation
            </span>
            <ul className="mt-4 space-y-2.5 text-xs text-zinc-400">
              {[
                { label: 'Home Pedestal', id: 'hero' },
                { label: 'Illuminated Showroom', id: 'showroom' },
                { label: 'Featured Sneakers', id: 'featured' },
                { label: 'All 8 Brands', id: 'brands' },
                { label: 'Limited Collection', id: 'limited' },
                { label: 'About SHOE BE DOO', id: 'about' },
              ].map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="transition-colors hover:text-white"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
              <li>
                <a
                  href="/social"
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenSocial();
                  }}
                  className="transition-colors hover:text-white"
                >
                  Social Hub (/social)
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-white">
              Brands (5 Models Each)
            </span>
            <div className="mt-4 grid grid-cols-2 gap-2.5 text-xs text-zinc-400">
              {BRANDS.map((b) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => onSelectBrand(b.id)}
                  className="text-left transition-colors hover:text-white"
                >
                  {b.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400">
            © 2026 SHOE BE DOO · CURATED SNEAKER SHOWROOM
          </span>

          <button
            type="button"
            onClick={() => onNavigate('hero')}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#111114] px-4 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-white transition-colors hover:border-white"
          >
            <span>Back To Top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
