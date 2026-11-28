import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  ChevronLeft,
  ChevronRight,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import { Sneaker } from '../types/sneaker';
import { ProductImageGallery } from './ProductImageGallery';
import { ResponsiveImg } from './ResponsiveImg';

interface ProductDetailProps {
  sneaker: Sneaker;
  allSneakers: Sneaker[];
  onClose: () => void;
  onSelectSneaker: (sneaker: Sneaker) => void;
}

export const ProductDetail: React.FC<ProductDetailProps> = ({
  sneaker,
  allSneakers,
  onClose,
  onSelectSneaker,
}) => {
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState<number>(9.5);
  const [activeGalleryIdx, setActiveGalleryIdx] = useState(0);
  const [selectedToast, setSelectedToast] = useState(false);

  useEffect(() => {
    setSelectedColorIdx(0);
    setSelectedSize(9.5);
    setActiveGalleryIdx(0);
    setSelectedToast(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [sneaker.id]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const handleAdjacent = (dir: -1 | 1) => {
    const idx = allSneakers.findIndex((s) => s.id === sneaker.id);
    if (idx === -1) return;
    const nextIdx = (idx + dir + allSneakers.length) % allSneakers.length;
    onSelectSneaker(allSneakers[nextIdx]);
  };

  const activeColor = sneaker.colors[selectedColorIdx] ?? sneaker.colors[0];

  // If the selected colorway has its own photograph, ensure it appears first
  const galleryImages = useMemo(() => {
    if (activeColor?.plateImage) {
      const rest = sneaker.galleryImages.filter((img) => img !== activeColor.plateImage);
      return [activeColor.plateImage, ...rest];
    }
    return sneaker.galleryImages;
  }, [activeColor?.plateImage, sneaker.galleryImages]);

  const relatedSneakers = useMemo(() => {
    const sameBrand = allSneakers.filter(
      (s) => s.id !== sneaker.id && s.brand === sneaker.brand
    );
    const sameCategory = allSneakers.filter(
      (s) =>
        s.id !== sneaker.id &&
        s.brand !== sneaker.brand &&
        s.category === sneaker.category
    );
    return [...sameBrand, ...sameCategory].slice(0, 4);
  }, [allSneakers, sneaker.id, sneaker.brand, sneaker.category]);

  return (
    <div
      role="region"
      aria-label={`${sneaker.brandName} ${sneaker.model} detail view`}
      className="min-h-screen w-full bg-[#09090B] pt-24 pb-20 text-[#FAFAFA]"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        {/* Top Navigation Bar */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
          <button
            type="button"
            onClick={onClose}
            className="group inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-medium uppercase tracking-[0.18em] text-white transition hover:border-white hover:bg-white hover:text-black"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
            <span>Return to Showroom</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleAdjacent(-1)}
              aria-label="Previous sneaker"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#111114] text-white transition hover:border-white"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="px-2 font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400">
              {sneaker.id} · {sneaker.modelCode}
            </span>
            <button
              type="button"
              onClick={() => handleAdjacent(1)}
              aria-label="Next sneaker"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#111114] text-white transition hover:border-white"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Main Two-Column Detail View */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left: High-Resolution Product Photography Gallery */}
          <div className="lg:col-span-7">
            <ProductImageGallery
              images={galleryImages}
              activeIndex={activeGalleryIdx}
              onChangeIndex={setActiveGalleryIdx}
              productName={sneaker.model}
              brandName={sneaker.brandName}
            />
          </div>

          {/* Right: Brand, Name, Model Code, Colorway, Size, Description, Materials */}
          <div className="flex flex-col space-y-6 lg:col-span-5">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-white">
                  {sneaker.brandName}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400">
                  {sneaker.category} · {sneaker.modelCode}
                </span>
              </div>

              <h1 className="mt-4 font-display text-2xl font-bold uppercase leading-[1.06] tracking-tight text-white sm:text-4xl">
                {sneaker.model}
              </h1>
              <p className="mt-1.5 font-serif text-lg italic text-zinc-300 sm:text-xl">
                {sneaker.subtitle}
              </p>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-y border-white/10 py-3.5">
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-white">
                  {activeColor?.name ?? sneaker.primaryColorName}
                </span>
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-zinc-400">
                  SHOE BE DOO · {sneaker.releaseYear}
                </span>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-zinc-300 sm:text-[15px]">
              {sneaker.description}
            </p>

            {/* Colorway Selector */}
            <div>
              <div className="mb-3 flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400">
                  Colorway
                </span>
                <span className="text-xs text-white">{activeColor?.name}</span>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {sneaker.colors.map((color, idx) => {
                  const active = idx === selectedColorIdx;
                  return (
                    <button
                      key={color.name}
                      type="button"
                      onClick={() => {
                        setSelectedColorIdx(idx);
                        setActiveGalleryIdx(0);
                      }}
                      className={`flex items-center gap-2.5 rounded-full border px-3.5 py-2 text-xs transition ${
                        active
                          ? 'border-white bg-white/15 text-white'
                          : 'border-white/15 bg-[#111114] text-zinc-400 hover:border-white/40 hover:text-white'
                      }`}
                    >
                      <span
                        className="h-4 w-4 rounded-full border border-white/30"
                        style={{
                          background: `linear-gradient(135deg, ${color.hex} 55%, ${color.secondaryHex} 55%)`,
                        }}
                      />
                      <span>{color.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Available Sizes Selector */}
            <div>
              <div className="mb-3 flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400">
                  Available Sizes (US)
                </span>
                <span className="font-mono text-[11px] text-white">US {selectedSize}</span>
              </div>
              <div className="grid grid-cols-5 gap-2">
                {sneaker.sizes.map((size) => {
                  const active = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`rounded-xl border py-2.5 font-mono text-xs transition ${
                        active
                          ? 'border-white bg-white font-semibold text-black'
                          : 'border-white/15 bg-[#111114] text-zinc-200 hover:border-white/50'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Materials */}
            <div className="rounded-2xl border border-white/10 bg-[#111114] p-5">
              <div className="mb-3 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-white">
                <Layers className="h-3.5 w-3.5 text-[#C9B38C]" />
                <span>Materials</span>
              </div>
              <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {sneaker.materials.map((mat) => (
                  <li key={mat} className="flex items-center gap-2 text-xs text-zinc-300">
                    <span className="h-1 w-1 rounded-full bg-white" />
                    <span>{mat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Specifications */}
            <div className="grid grid-cols-2 gap-3">
              {sneaker.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="rounded-xl border border-white/10 bg-[#111114] px-4 py-3"
                >
                  <span className="block font-mono text-[9px] uppercase tracking-[0.2em] text-zinc-400">
                    {spec.label}
                  </span>
                  <span className="mt-1 block text-xs font-medium text-white">
                    {spec.value}
                  </span>
                </div>
              ))}
            </div>

            {/* Showroom Selection Confirmation */}
            <div className="space-y-3 pt-1">
              <button
                type="button"
                onClick={() => setSelectedToast((v) => !v)}
                className="flex w-full items-center justify-center gap-2.5 rounded-full bg-white px-6 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-black transition hover:bg-zinc-200"
              >
                {selectedToast ? (
                  <>
                    <Check className="h-4 w-4" />
                    <span>Saved To Showroom Viewing List (US {selectedSize})</span>
                  </>
                ) : (
                  <span>Select Size US {selectedSize} For In-Store Viewing</span>
                )}
              </button>
              <div className="flex items-center justify-center gap-2 text-[11px] text-zinc-400">
                <ShieldCheck className="h-3.5 w-3.5 text-white" />
                <span>SHOE BE DOO Product Showcase · Display Only</span>
              </div>
            </div>
          </div>
        </div>

        {/* Related Sneakers */}
        <section className="mt-16 border-t border-white/10 pt-12">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-zinc-400">
                Continue Exploring
              </span>
              <h2 className="mt-1 font-display text-2xl font-bold uppercase tracking-tight text-white sm:text-3xl">
                Related Sneakers
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="font-mono text-xs uppercase tracking-[0.18em] text-zinc-300 transition hover:text-white"
            >
              All 40 Models →
            </button>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {relatedSneakers.map((rel) => (
              <button
                key={rel.id}
                type="button"
                onClick={() => onSelectSneaker(rel)}
                className="group flex flex-col rounded-2xl border border-white/10 bg-[#111114] p-4 text-left transition hover:border-white/40"
              >
                <div className="mb-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400">
                  <span>{rel.brandName}</span>
                  <span>{rel.modelCode}</span>
                </div>
                <div className="overflow-hidden rounded-xl bg-[#09090B]">
                  <ResponsiveImg
                    originalPath={rel.image}
                    sizes="(max-width: 640px) 90vw, (max-width: 1024px) 44vw, 22vw"
                    width={480}
                    height={360}
                    alt={`${rel.brandName} ${rel.model}`}
                    className="aspect-[4/3] w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="mt-3">
                  <span className="block truncate font-display text-base font-semibold text-white">
                    {rel.model}
                  </span>
                  <span className="mt-0.5 block truncate text-xs text-zinc-400">
                    {rel.category} · {rel.primaryColorName}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
