import React from 'react';
import { ArrowLeft, ArrowUpRight, Lock, Play, Sparkles } from 'lucide-react';
import { socialLinks, SocialLinkItem, STORE_SOCIAL_INFO } from '../data/socialLinks';
import { SocialBackground } from './SocialBackground';
import { SocialPlatformIcon } from './SocialIcons';
import { ResponsiveImg } from './ResponsiveImg';

interface SocialHubProps {
  onBackToShowroom: () => void;
}

const formatIndex = (order: number) => String(order).padStart(2, '0');

const CardCornerTicks: React.FC<{ crimson?: boolean }> = ({ crimson = false }) => (
  <>
    <span
      className={`pointer-events-none absolute left-0 top-0 h-2.5 w-2.5 border-l border-t ${
        crimson ? 'border-[#DC2626]/80' : 'border-white/40'
      }`}
    />
    <span
      className={`pointer-events-none absolute right-0 top-0 h-2.5 w-2.5 border-r border-t ${
        crimson ? 'border-[#DC2626]/80' : 'border-white/40'
      }`}
    />
    <span
      className={`pointer-events-none absolute bottom-0 left-0 h-2.5 w-2.5 border-b border-l ${
        crimson ? 'border-[#DC2626]/80' : 'border-white/40'
      }`}
    />
    <span
      className={`pointer-events-none absolute bottom-0 right-0 h-2.5 w-2.5 border-b border-r ${
        crimson ? 'border-[#DC2626]/80' : 'border-white/40'
      }`}
    />
  </>
);

interface SocialCardShellProps {
  item: SocialLinkItem;
  className?: string;
  children: React.ReactNode;
}

const SocialCardShell: React.FC<SocialCardShellProps> = ({ item, className = '', children }) => {
  const isConfigured = item.enabled && item.url.trim().length > 0;

  if (isConfigured) {
    return (
      <a
        href={item.url}
        target="_blank"
        rel="noopener noreferrer"
        className={`group relative block cursor-pointer transition-transform duration-300 hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${className}`}
        aria-label={`Open ${item.platform}`}
      >
        {children}
      </a>
    );
  }

  return (
    <div
      className={`relative select-none ${className}`}
      aria-disabled="true"
      title={`${item.platform} URL will be configured in src/data/socialLinks.ts`}
    >
      {children}
    </div>
  );
};

export const SocialHub: React.FC<SocialHubProps> = ({ onBackToShowroom }) => {
  const orderedLinks = [...socialLinks].sort((a, b) => a.displayOrder - b.displayOrder);
  const instagramItem = orderedLinks.find((item) => item.id === 'instagram');
  const whatsappItem = orderedLinks.find((item) => item.id === 'whatsapp');
  const youtubeItem = orderedLinks.find((item) => item.id === 'youtube');
  const mapsItem = orderedLinks.find((item) => item.id === 'maps');
  const gridItems = orderedLinks.filter(
    (item) => !['instagram', 'whatsapp', 'youtube', 'maps'].includes(item.id)
  );
  const configuredCount = orderedLinks.filter((item) => item.enabled && item.url.trim()).length;

  return (
    <div className="relative min-h-screen w-full overflow-x-clip bg-[#08080A] pt-24 pb-12 text-[#FAFAFA] sm:pt-28">
      <SocialBackground />

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        {/* TOP UTILITY BAR */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBackToShowroom}
            className="group inline-flex items-center gap-2 border border-white/20 bg-black/75 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-200 transition-colors hover:border-white hover:bg-white hover:text-black"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
            <span>Back To Showroom</span>
          </button>

          <div className="inline-flex items-center gap-2.5 border border-white/15 bg-black/75 px-3.5 py-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#DC2626]" />
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-300">
              {configuredCount} / {orderedLinks.length} Channels Live
            </span>
          </div>
        </div>

        {/* COMPACT ART-DIRECTED BRAND HERO */}
        <section className="relative overflow-hidden border border-white/20 bg-gradient-to-br from-[#131318]/95 via-[#0D0D11]/95 to-[#09090B]/95 p-5 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)] sm:p-7 lg:px-10 lg:py-8">
          <CardCornerTicks />
          {/* Top metallic spotlight catchline */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/55 to-transparent" />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 55% 65% at 78% 45%, rgba(220,38,38,0.12) 0%, rgba(201,179,140,0.06) 35%, transparent 72%)',
            }}
          />

          <div className="relative z-10 grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
            {/* Left Identity + Editorial Headline (Compact vertical rhythm) */}
            <div className="min-w-0 lg:col-span-7">
              {/* Prominent Authentic SHOE BE DOO Brand Logo Showcase Frame */}
              <div className="mb-5 inline-flex max-w-full items-center gap-3.5 border border-white/25 bg-gradient-to-r from-black via-[#121216] to-black px-3.5 py-2.5 shadow-[0_0_28px_rgba(255,255,255,0.07)] sm:gap-4 sm:px-4 sm:py-3">
                <div className="relative flex aspect-square h-11 w-11 shrink-0 items-center justify-center border border-white/35 bg-black sm:h-12 sm:w-12">
                  <span className="font-display text-sm font-extrabold tracking-tight text-white sm:text-base">
                    SBD
                  </span>
                  <span className="pointer-events-none absolute inset-x-1 top-0 h-px bg-gradient-to-r from-transparent via-[#C9B38C] to-transparent" />
                </div>
                <div className="min-w-0">
                  <span className="block font-display text-base font-extrabold tracking-[0.2em] text-white sm:text-lg">
                    {STORE_SOCIAL_INFO.storeName}
                  </span>
                  <span className="block font-mono text-[9px] uppercase tracking-[0.26em] text-[#C9B38C]">
                    CURATED SNEAKER SHOWROOM
                  </span>
                </div>
              </div>

              <div className="mb-3 flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 bg-[#DC2626] px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-white">
                  <Sparkles className="h-3 w-3" />
                  {STORE_SOCIAL_INFO.tagline}
                </span>
                <span className="border border-white/15 bg-black/60 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.22em] text-zinc-400">
                  SOCIAL CAMPAIGN · EDITION 2026
                </span>
              </div>

              <h1 className="font-display text-[clamp(1.7rem,3.6vw,3.15rem)] font-extrabold uppercase leading-[0.98] tracking-[-0.03em] text-white">
                {STORE_SOCIAL_INFO.introduction}
              </h1>

              <p className="mt-3 max-w-xl font-serif text-lg italic leading-snug text-zinc-300 sm:text-xl">
                {STORE_SOCIAL_INFO.subtitle}
              </p>
            </div>

            {/* Right Layered Sneaker Photography Composition */}
            <div className="relative mx-auto w-full max-w-[440px] lg:col-span-5 lg:max-w-none">
              <div className="relative py-2 pl-3 pr-2 sm:pl-6">
                {/* Secondary offset archival plate */}
                <div className="absolute -bottom-1 left-0 z-0 hidden w-36 -rotate-3 overflow-hidden border border-white/25 bg-black p-1 shadow-xl sm:block">
                  <ResponsiveImg
                    originalPath="/images/sneakers/nb-990-atelier.jpg"
                    sizes="140px"
                    width={480}
                    height={360}
                    loading="eager"
                    alt="SHOE BE DOO archival silhouette detail"
                    className="aspect-[4/3] w-full object-cover opacity-90"
                  />
                </div>

                {/* Primary Hero Sneaker Plate */}
                <div className="relative z-10 overflow-hidden border border-white/30 bg-[#09090B] p-2 shadow-[0_24px_48px_-12px_rgba(0,0,0,0.95)]">
                  <div className="relative overflow-hidden">
                    <ResponsiveImg
                      originalPath="/images/sneakers/jordan-1-heritage.jpg"
                      preferFull={true}
                      sizes="(max-width: 1024px) 90vw, 430px"
                      width={1000}
                      height={750}
                      loading="eager"
                      fetchPriority="high"
                      alt="SHOE BE DOO campaign signature silhouette"
                      className="aspect-[16/10] w-full object-cover"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                    <span className="absolute left-2.5 top-2.5 bg-black/80 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.2em] text-[#C9B38C]">
                      SBD · CAMPAIGN ARCHIVE
                    </span>
                  </div>
                  <div className="mt-2 flex items-center justify-between gap-2 px-1">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-200">
                      8 BRANDS · 40 PAIRS
                    </span>
                    <span className="shrink-0 bg-white px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-black">
                      SBD ARCHIVE
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PRIMARY FOCUS: EDITORIAL 10-CHANNEL SOCIAL SHOWCASE */}
        <section className="mt-8 space-y-5" aria-label="Official SHOE BE DOO social links">
          <div className="flex flex-wrap items-end justify-between gap-3 border-b border-white/12 pb-3">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#C9B38C]">
                10 Official Touchpoints
              </span>
              <h2 className="mt-0.5 font-display text-xl font-bold uppercase tracking-tight text-white sm:text-2xl">
                Connect Across Platforms
              </h2>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-400">
              Links managed via <code className="text-zinc-200">src/data/socialLinks.ts</code>
            </span>
          </div>

          {/* TIER 1: PROMINENT DUO — INSTAGRAM (FEATURED LOOKBOOK) & WHATSAPP (DIRECT CONCIERGE) */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5">
            {instagramItem && (
              <SocialCardShell item={instagramItem} className="lg:col-span-7">
                <div className="relative flex h-full flex-col justify-between overflow-hidden border border-white/25 bg-gradient-to-br from-[#141418] via-[#101014] to-[#0A0A0D] p-5 transition-colors group-hover:border-white sm:p-6">
                  <CardCornerTicks />
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />

                  <div className="relative z-10 flex flex-wrap items-start justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3.5">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-white/30 bg-white text-black shadow-[0_0_24px_rgba(255,255,255,0.16)]">
                        <SocialPlatformIcon icon={instagramItem.icon} className="h-5 w-5" />
                      </div>
                      <div className="min-w-0">
                        <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-[#DC2626]">
                          01 · Featured Editorial Feed
                        </span>
                        <h3 className="font-display text-xl font-extrabold uppercase tracking-tight text-white sm:text-2xl">
                          {instagramItem.platform}
                        </h3>
                      </div>
                    </div>

                    {instagramItem.enabled && instagramItem.url ? (
                      <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap bg-white px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-black">
                        Follow <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    ) : (
                      <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap border border-white/15 bg-black/75 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-zinc-400">
                        <Lock className="h-2.5 w-2.5" /> Link Pending
                      </span>
                    )}
                  </div>

                  {/* Mini Studio Contact Sheet Strip */}
                  <div className="relative z-10 my-4 grid grid-cols-3 gap-2.5">
                    {[
                      '/images/sneakers/nike-air-force-craft.jpg',
                      '/images/sneakers/adidas-stan-green.jpg',
                      '/images/sneakers/jordan-obsidian-velvet.jpg',
                    ].map((imgPath, i) => (
                      <div
                        key={imgPath}
                        className="overflow-hidden border border-white/15 bg-black p-1 transition-colors group-hover:border-white/35"
                      >
                        <ResponsiveImg
                          originalPath={imgPath}
                          sizes="160px"
                          width={480}
                          height={360}
                          alt={`SHOE BE DOO Instagram preview ${i + 1}`}
                          className="aspect-[4/3] w-full object-cover"
                        />
                      </div>
                    ))}
                  </div>

                  <div className="relative z-10 flex flex-wrap items-baseline justify-between gap-2 border-t border-white/10 pt-3">
                    <p className="font-display text-sm font-semibold uppercase tracking-wide text-white">
                      {instagramItem.label}
                    </p>
                    <p className="text-xs text-zinc-400">{instagramItem.description}</p>
                  </div>
                </div>
              </SocialCardShell>
            )}

            {whatsappItem && (
              <SocialCardShell item={whatsappItem} className="lg:col-span-5">
                <div className="relative flex h-full flex-col justify-between overflow-hidden border border-[#DC2626]/45 bg-gradient-to-br from-[#191114] via-[#120F12] to-[#0B0B0D] p-5 transition-colors group-hover:border-[#DC2626] sm:p-6">
                  <CardCornerTicks crimson />
                  <div
                    className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full"
                    style={{
                      background: 'radial-gradient(circle, rgba(220,38,38,0.22) 0%, transparent 70%)',
                    }}
                  />

                  <div className="relative z-10 flex flex-wrap items-start justify-between gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#DC2626] text-white shadow-[0_0_24px_rgba(220,38,38,0.35)]">
                      <SocialPlatformIcon icon={whatsappItem.icon} className="h-5 w-5" />
                    </div>
                    {whatsappItem.enabled && whatsappItem.url ? (
                      <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap bg-white px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-black">
                        Message <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    ) : (
                      <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap border border-[#DC2626]/35 bg-black/75 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-zinc-300">
                        <Lock className="h-2.5 w-2.5 text-[#DC2626]" /> Link Pending
                      </span>
                    )}
                  </div>

                  <div className="relative z-10 my-5">
                    <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-[#C9B38C]">
                      02 · Direct Concierge Desk
                    </span>
                    <h3 className="mt-1 font-display text-2xl font-extrabold uppercase tracking-tight text-white sm:text-3xl">
                      {whatsappItem.platform}
                    </h3>
                    <p className="mt-1 font-serif text-lg italic text-zinc-200">
                      {whatsappItem.label}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-zinc-300">
                      {whatsappItem.description}
                    </p>
                  </div>

                  <div className="relative z-10 flex items-center justify-between border border-white/15 bg-black/60 px-3.5 py-2.5 font-mono text-[10px] uppercase tracking-[0.15em] text-zinc-300">
                    <span>
                      {whatsappItem.enabled && whatsappItem.url
                        ? 'Open WhatsApp Showroom Chat'
                        : 'Awaiting official WhatsApp URL'}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#DC2626]" />
                  </div>
                </div>
              </SocialCardShell>
            )}
          </div>

          {/* TIER 2: EDITORIAL FEATURED PAIR — YOUTUBE & STORE LOCATION */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5">
            {youtubeItem && (
              <SocialCardShell item={youtubeItem} className="lg:col-span-6">
                <div className="relative flex h-full items-center justify-between gap-4 overflow-hidden border border-white/18 bg-[#101014] p-5 transition-colors group-hover:border-white/55">
                  <CardCornerTicks />
                  <div className="min-w-0 flex-1">
                    <div className="mb-2 flex items-center gap-2.5">
                      <span className="font-mono text-[10px] text-[#C9B38C]">03</span>
                      <span className="h-px w-6 bg-white/20" />
                      <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-zinc-400">
                        Motion Channel
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-white/25 bg-black text-white">
                        <SocialPlatformIcon icon={youtubeItem.icon} className="h-5 w-5" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-display text-lg font-extrabold uppercase text-white">
                          {youtubeItem.platform}
                        </h3>
                        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-400">
                          {youtubeItem.label}
                        </p>
                      </div>
                    </div>
                    <p className="mt-3 text-xs leading-relaxed text-zinc-400">
                      {youtubeItem.description}
                    </p>
                  </div>

                  {/* Subtle framed video still thumbnail */}
                  <div className="relative hidden w-36 shrink-0 overflow-hidden border border-white/20 bg-black p-1 sm:block">
                    <ResponsiveImg
                      originalPath="/images/sneakers/adidas-monolith-slate.jpg"
                      sizes="144px"
                      width={480}
                      height={360}
                      alt="SHOE BE DOO YouTube unboxing still"
                      className="aspect-video w-full object-cover opacity-80"
                    />
                    <span className="absolute inset-0 flex items-center justify-center">
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-black/80 text-white ring-1 ring-white/40">
                        <Play className="ml-0.5 h-3 w-3 fill-current" />
                      </span>
                    </span>
                  </div>
                </div>
              </SocialCardShell>
            )}

            {mapsItem && (
              <SocialCardShell item={mapsItem} className="lg:col-span-6">
                <div className="relative flex h-full items-center justify-between gap-4 overflow-hidden border border-white/18 bg-[#101014] p-5 transition-colors group-hover:border-white/55">
                  <CardCornerTicks />
                  {/* Architectural street coordinate line texture */}
                  <svg
                    viewBox="0 0 220 120"
                    className="pointer-events-none absolute right-0 top-0 h-full w-48 text-white/[0.06]"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1"
                  >
                    <path d="M10 20h200M10 60h200M10 100h200M50 0v120M115 0v120M180 0v120" />
                    <circle cx="115" cy="60" r="18" stroke="#DC2626" strokeOpacity="0.6" strokeDasharray="4 3" />
                  </svg>

                  <div className="relative z-10 min-w-0 flex-1">
                    <div className="mb-2 flex items-center gap-2.5">
                      <span className="font-mono text-[10px] text-[#C9B38C]">04</span>
                      <span className="h-px w-6 bg-white/20" />
                      <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-zinc-400">
                        Flagship Locator
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#DC2626]/45 bg-[#DC2626]/15 text-[#DC2626]">
                        <SocialPlatformIcon icon={mapsItem.icon} className="h-5 w-5" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-display text-base font-extrabold uppercase text-white sm:text-lg">
                          {mapsItem.platform}
                        </h3>
                        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-400">
                          {mapsItem.label}
                        </p>
                      </div>
                    </div>
                    <p className="mt-3 text-xs leading-relaxed text-zinc-400">
                      {mapsItem.description}
                    </p>
                  </div>

                  <span className="relative z-10 shrink-0 border border-white/15 bg-black/75 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-zinc-400">
                    {mapsItem.enabled && mapsItem.url ? 'Directions' : 'Pending'}
                  </span>
                </div>
              </SocialCardShell>
            )}
          </div>

          {/* TIER 3: ARCHITECTURAL HANGTAG CARDS FOR THE REMAINING 6 PLATFORMS */}
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
            {gridItems.map((item) => {
              const isLive = item.enabled && item.url.trim().length > 0;
              return (
                <SocialCardShell key={item.id} item={item}>
                  <div className="relative flex h-full flex-col justify-between overflow-hidden border border-white/15 bg-gradient-to-b from-[#121216] to-[#0B0B0E] p-5 transition-colors group-hover:border-white/55">
                    <CardCornerTicks />
                    {/* Subtle diagonal highlight sheen on hover */}
                    <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-60 transition-opacity group-hover:opacity-100" />

                    <div>
                      <div className="mb-3 flex items-center justify-between gap-2">
                        <span className="font-mono text-[10px] tracking-[0.2em] text-[#C9B38C]">
                          {formatIndex(item.displayOrder)} // CHANNEL
                        </span>
                        {isLive ? (
                          <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase text-white">
                            Open <ArrowUpRight className="h-3.5 w-3.5" />
                          </span>
                        ) : (
                          <span className="border border-white/12 bg-black/70 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-zinc-500">
                            Pending
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-white/20 bg-black text-white transition-colors group-hover:border-white group-hover:bg-white group-hover:text-black">
                          <SocialPlatformIcon icon={item.icon} className="h-5 w-5" />
                        </div>
                        <div className="min-w-0">
                          <h3 className="font-display text-sm font-bold uppercase tracking-wide text-white sm:text-base">
                            {item.platform}
                          </h3>
                          <p className="font-mono text-[10px] text-zinc-400">{item.label}</p>
                        </div>
                      </div>
                    </div>

                    <p className="mt-3.5 border-t border-white/10 pt-2.5 text-xs leading-relaxed text-zinc-400">
                      {item.description}
                    </p>
                  </div>
                </SocialCardShell>
              );
            })}
          </div>
        </section>

        {/* COMPACT BRAND FOOTER */}
        <footer className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <div className="flex aspect-square h-9 w-9 items-center justify-center border border-white/30 bg-black">
              <span className="font-display text-[11px] font-extrabold text-white">SBD</span>
            </div>
            <div>
              <span className="block font-display text-xs font-extrabold uppercase tracking-[0.2em] text-white">
                {STORE_SOCIAL_INFO.storeName}
              </span>
              <span className="block font-mono text-[9px] uppercase tracking-[0.2em] text-zinc-400">
                © 2026 · {STORE_SOCIAL_INFO.tagline}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onBackToShowroom}
            className="inline-flex items-center gap-2 bg-white px-5 py-2.5 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-black transition-colors hover:bg-zinc-200"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back To Main Showroom</span>
          </button>
        </footer>
      </div>
    </div>
  );
};
