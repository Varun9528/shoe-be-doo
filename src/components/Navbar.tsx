import React, { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
  onOpenSocial: () => void;
  activeBrandLabel?: string | null;
  totalDisplayed: number;
  inDetailView?: boolean;
  inSocialView?: boolean;
}

const NAV_LINKS = [
  { label: 'Showroom', target: 'showroom' },
  { label: 'Featured', target: 'featured' },
  { label: 'Brands', target: 'brands' },
  { label: 'Vault', target: 'limited' },
  { label: 'About', target: 'about' },
];

export const Navbar: React.FC<NavbarProps> = ({
  onNavigate,
  onOpenSocial,
  activeBrandLabel,
  totalDisplayed,
  inDetailView = false,
  inSocialView = false,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (target: string) => {
    setMobileOpen(false);
    onNavigate(target);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-200 ${
          scrolled || inDetailView
            ? 'border-b border-white/10 bg-[#09090B]/92 py-3.5 backdrop-blur-md'
            : 'bg-gradient-to-b from-[#09090B]/95 via-[#09090B]/55 to-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <button
            type="button"
            onClick={() => handleLinkClick('hero')}
            className="group flex items-center gap-3 text-left"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/25 bg-black transition-colors group-hover:border-white group-hover:bg-white">
              <span className="font-display text-[11px] font-extrabold tracking-tight text-white transition-colors group-hover:text-black">
                SBD
              </span>
            </div>
            <div>
              <span className="block font-display text-sm font-extrabold tracking-[0.18em] text-white sm:text-base">
                SHOE BE DOO
              </span>
              <span className="block font-mono text-[9px] uppercase tracking-[0.24em] text-zinc-400">
                Curated Sneaker Showroom
              </span>
            </div>
          </button>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary navigation">
            {NAV_LINKS.map((link) => (
              <button
                key={link.target}
                type="button"
                onClick={() => handleLinkClick(link.target)}
                className="group relative py-1 text-xs font-medium uppercase tracking-[0.18em] text-zinc-400 transition-colors hover:text-white"
              >
                {link.label}
                <span className="absolute inset-x-0 -bottom-0.5 h-px scale-x-0 bg-white transition-transform duration-200 group-hover:scale-x-100" />
              </button>
            ))}
            <a
              href="/social"
              onClick={(e) => {
                e.preventDefault();
                setMobileOpen(false);
                onOpenSocial();
              }}
              className={`group relative py-1 text-xs font-medium uppercase tracking-[0.18em] transition-colors ${
                inSocialView ? 'text-white' : 'text-zinc-400 hover:text-white'
              }`}
            >
              Social Hub
              <span
                className={`absolute inset-x-0 -bottom-0.5 h-px bg-white transition-transform duration-200 ${
                  inSocialView ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                }`}
              />
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => handleLinkClick('showroom')}
              className="hidden items-center gap-2 rounded-full border border-white/15 bg-[#111114] px-3.5 py-1.5 text-xs transition-colors hover:border-white sm:inline-flex"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-white" />
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white">
                {activeBrandLabel ? `${activeBrandLabel} · ` : ''}
                {totalDisplayed} Models
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 text-zinc-300" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#111114] text-white transition-colors hover:border-white lg:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div className="fixed inset-x-0 top-[68px] z-30 border-b border-white/15 bg-[#09090B]/95 px-6 py-6 backdrop-blur-xl lg:hidden">
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((link, idx) => (
              <button
                key={link.target}
                type="button"
                onClick={() => handleLinkClick(link.target)}
                className="flex items-center justify-between border-b border-white/10 py-3 text-left"
              >
                <span className="font-display text-lg font-semibold uppercase tracking-[0.08em] text-white">
                  {link.label}
                </span>
                <span className="font-mono text-xs text-zinc-400">0{idx + 1}</span>
              </button>
            ))}
            <a
              href="/social"
              onClick={(e) => {
                e.preventDefault();
                setMobileOpen(false);
                onOpenSocial();
              }}
              className="flex items-center justify-between border-b border-white/10 py-3 text-left"
            >
              <span className="font-display text-lg font-semibold uppercase tracking-[0.08em] text-white">
                Social Hub
              </span>
              <span className="font-mono text-xs text-[#DC2626]">/social</span>
            </a>
          </div>
        </div>
      )}
    </>
  );
};
