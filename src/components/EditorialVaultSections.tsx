import React, { useState } from 'react';
import { ArrowUpRight, Check, Crown, Mail } from 'lucide-react';
import { Sneaker } from '../types/sneaker';
import { ResponsiveImg } from './ResponsiveImg';

interface EditorialVaultSectionsProps {
  sneakers: Sneaker[];
  onSelectSneaker: (sneaker: Sneaker) => void;
  onExploreShowroom: () => void;
}

export const EditorialVaultSections: React.FC<EditorialVaultSectionsProps> = ({
  sneakers,
  onSelectSneaker,
  onExploreShowroom,
}) => {
  const newArrivals = sneakers.filter((s) => s.collections.includes('New Arrivals')).slice(0, 4);
  const limitedEdition = sneakers
    .filter((s) => s.collections.includes('Limited Edition'))
    .slice(0, 3);

  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleDispatchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <>
      {/* NEW ARRIVALS */}
      <section className="relative border-t border-white/10 bg-[#09090B] py-20 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-zinc-400">
                Fresh On Shelf
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-tight text-white sm:text-4xl">
                New Arrivals
              </h2>
            </div>
            <button
              type="button"
              onClick={onExploreShowroom}
              className="inline-flex items-center gap-2 self-start font-mono text-xs uppercase tracking-[0.18em] text-white transition-colors hover:text-zinc-300 sm:self-auto"
            >
              <span>Browse All 40 Pairs</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {newArrivals.map((item) => (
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
                className="group cursor-pointer border-t border-white/15 pt-5 transition-colors hover:border-white"
              >
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400">
                  <span>{item.brandName}</span>
                  <span className="text-white">{item.modelCode}</span>
                </div>

                <div className="relative my-4 overflow-hidden rounded-2xl bg-[#111114]">
                  <ResponsiveImg
                    originalPath={item.image}
                    sizes="(max-width: 768px) 92vw, (max-width: 1024px) 44vw, 22vw"
                    width={480}
                    height={360}
                    alt={`${item.brandName} ${item.model}`}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <h3 className="font-display text-lg font-semibold text-white">
                  {item.model}
                </h3>
                <div className="mt-1 flex items-center justify-between text-xs text-zinc-400">
                  <span>{item.category}</span>
                  <span className="truncate font-mono text-zinc-300">{item.primaryColorName}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LIMITED EDITION COLLECTION */}
      <section
        id="limited"
        className="relative overflow-hidden border-t border-white/10 bg-[#0B0B0E] py-20 sm:py-28"
      >
        <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="mb-14 text-center">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.26em] text-white">
              <Crown className="h-3.5 w-3.5" />
              <span>Collector Wall</span>
            </div>
            <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-white sm:text-5xl">
              Limited Edition Collection
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-zinc-400">
              Select retro releases, suede classics, and special colorway editions displayed in
              the SHOE BE DOO showcase.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {limitedEdition.map((item) => (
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
                className="group relative cursor-pointer overflow-hidden rounded-3xl border border-white/15 bg-[#111114] p-6 transition-colors duration-200 hover:border-white/50"
              >
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-300">
                    {item.brandName} · {item.modelCode}
                  </span>
                  <span className="font-mono text-xs text-zinc-400">{item.category}</span>
                </div>

                <div className="relative my-5 overflow-hidden rounded-2xl bg-[#09090B]">
                  <ResponsiveImg
                    originalPath={item.image}
                    sizes="(max-width: 1024px) 90vw, 30vw"
                    width={480}
                    height={360}
                    alt={`${item.brandName} ${item.model}`}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="flex items-end justify-between gap-3">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400">
                      {item.subtitle}
                    </span>
                    <h3 className="mt-1 font-display text-2xl font-bold text-white">
                      {item.model}
                    </h3>
                  </div>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-white" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT SHOE BE DOO */}
      <section
        id="about"
        className="relative border-t border-white/10 bg-[#09090B] py-20 sm:py-28"
      >
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-6">
            <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-zinc-400">
              About SHOE BE DOO
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold uppercase leading-[1.04] tracking-tight text-white sm:text-5xl">
              Black, White, and Focused on Every Sneaker.
            </h2>
            <p className="mt-6 font-serif text-2xl italic leading-relaxed text-zinc-200">
              &ldquo;Designed as the digital companion to the SHOE BE DOO showroom—clean black walls,
              warm shelf light, and crisp product photography.&rdquo;
            </p>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
              Every pair in our 40-shoe catalog is presented with its model code, colorway, sizing,
              materials, and high-resolution zoomable photography—without checkout clutter or
              pricing distractions.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6">
            {[
              {
                num: '01',
                title: '40 Distinct Models',
                desc: 'Five individual silhouettes curated for Nike, Adidas, Jordan, Puma, New Balance, ASICS, Converse, and Reebok.',
              },
              {
                num: '02',
                title: 'Crisp Studio Gallery',
                desc: 'Zoomable and full-screen product photography highlighting leather grain, mesh weaves, and sole geometry.',
              },
              {
                num: '03',
                title: 'Monochrome Storefront',
                desc: 'Black-and-white visual identity paired with warm showroom shelf highlights.',
              },
              {
                num: '04',
                title: 'Pure Showcase Experience',
                desc: 'Browse collections, compare colorways, and inspect details without accounts or checkout.',
              },
            ].map((pillar) => (
              <div
                key={pillar.num}
                className="rounded-2xl border border-white/10 bg-[#111114] p-6"
              >
                <span className="font-mono text-xs text-zinc-400">{pillar.num}</span>
                <h3 className="mt-3 font-display text-lg font-semibold text-white">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-zinc-400">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEWSLETTER VISUAL SECTION (FRONTEND ONLY) */}
      <section className="relative border-t border-white/10 bg-[#0A0A0D] py-20">
        <div className="mx-auto max-w-[1100px] px-5 sm:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-[#111114] p-8 text-center sm:p-14">
            <div className="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black text-white">
              <Mail className="h-4 w-4" />
            </div>
            <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-zinc-400">
              SHOE BE DOO Updates
            </span>
            <h2 className="mt-3 font-display text-2xl font-bold uppercase tracking-tight text-white sm:text-4xl">
              Stay Updated On New Shelf Drops
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-sm text-zinc-400">
              Visual preview list for upcoming seasonal showroom arrivals. Local frontend preview
              only.
            </p>

            <form
              onSubmit={handleDispatchSubmit}
              className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@shoebedoo.store"
                aria-label="Email address for SHOE BE DOO updates"
                className="flex-1 rounded-full border border-white/20 bg-[#09090B] px-5 py-3.5 text-xs text-white placeholder-zinc-500 focus:border-white focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-black transition-colors hover:bg-zinc-200"
              >
                {subscribed ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    <span>Subscribed</span>
                  </>
                ) : (
                  <span>Notify Me</span>
                )}
              </button>
            </form>

            {subscribed && (
              <p className="mt-4 font-mono text-[11px] text-white">
                Recorded locally for this session — thank you for visiting SHOE BE DOO.
              </p>
            )}
          </div>
        </div>
      </section>
    </>
  );
};
