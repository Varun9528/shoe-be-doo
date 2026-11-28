import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { ResponsiveImg } from './ResponsiveImg';

interface ProductImageGalleryProps {
  images: string[];
  activeIndex: number;
  onChangeIndex: (index: number) => void;
  productName: string;
  brandName: string;
}

export const ProductImageGallery: React.FC<ProductImageGalleryProps> = ({
  images,
  activeIndex,
  onChangeIndex,
  productName,
  brandName,
}) => {
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [fullscreenOpen, setFullscreenOpen] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const safeIdx = Math.min(activeIndex, Math.max(0, images.length - 1));
  const currentSrc = images[safeIdx] ?? images[0];
  const hasMultiple = images.length > 1;

  useEffect(() => {
    setZoom(1);
    setOffset({ x: 0, y: 0 });
  }, [currentSrc]);

  useEffect(() => {
    if (!fullscreenOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setFullscreenOpen(false);
      if (hasMultiple && e.key === 'ArrowRight') {
        onChangeIndex((safeIdx + 1) % images.length);
      }
      if (hasMultiple && e.key === 'ArrowLeft') {
        onChangeIndex((safeIdx - 1 + images.length) % images.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [fullscreenOpen, hasMultiple, images.length, onChangeIndex, safeIdx]);

  const handleZoomIn = () => setZoom((z) => Math.min(2.4, +(z + 0.4).toFixed(1)));
  const handleZoomOut = () => {
    setZoom((z) => {
      const next = Math.max(1, +(z - 0.4).toFixed(1));
      if (next === 1) setOffset({ x: 0, y: 0 });
      return next;
    });
  };
  const handleReset = () => {
    setZoom(1);
    setOffset({ x: 0, y: 0 });
  };

  const handlePrev = () => {
    if (!hasMultiple) return;
    onChangeIndex((safeIdx - 1 + images.length) % images.length);
  };

  const handleNext = () => {
    if (!hasMultiple) return;
    onChangeIndex((safeIdx + 1) % images.length);
  };

  return (
    <div className="space-y-4">
      {/* Main Studio Frame */}
      <div className="relative h-[320px] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0A0A0C] sm:h-[460px] lg:h-[540px]">
        <div
          className={`flex h-full w-full items-center justify-center p-4 sm:p-8 ${
            zoom > 1
              ? dragging
                ? 'cursor-grabbing touch-none'
                : 'cursor-grab touch-none'
              : 'touch-pan-y'
          }`}
          onTouchStart={(e) => {
            if (zoom === 1 && hasMultiple && e.touches.length === 1) {
              touchStartX.current = e.touches[0].clientX;
            }
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null || zoom > 1 || !hasMultiple) return;
            const dx = e.changedTouches[0].clientX - touchStartX.current;
            touchStartX.current = null;
            if (Math.abs(dx) > 45) {
              if (dx < 0) handleNext();
              else handlePrev();
            }
          }}
          onPointerDown={(e) => {
            if (zoom <= 1) return;
            setDragging(true);
            setDragStart({ x: e.clientX - offset.x, y: e.clientY - offset.y });
          }}
          onPointerMove={(e) => {
            if (!dragging || zoom <= 1) return;
            setOffset({
              x: Math.max(-260, Math.min(260, e.clientX - dragStart.x)),
              y: Math.max(-200, Math.min(200, e.clientY - dragStart.y)),
            });
          }}
          onPointerUp={() => setDragging(false)}
          onPointerLeave={() => setDragging(false)}
        >
          <ResponsiveImg
            key={currentSrc}
            originalPath={currentSrc}
            preferFull={true}
            sizes="(max-width: 1024px) 94vw, 56vw"
            width={1000}
            height={750}
            loading="eager"
            fetchPriority="high"
            alt={`${brandName} ${productName}${hasMultiple ? ` view ${safeIdx + 1}` : ''}`}
            draggable={false}
            style={{
              transform: `translate(${offset.x}px, ${offset.y}px) scale(${zoom})`,
              transition: dragging ? 'none' : 'transform 220ms ease-out, opacity 220ms ease-out',
            }}
            className="max-h-full max-w-full select-none rounded-xl object-contain"
          />
        </div>

        {/* Top Controls: Zoom & Fullscreen */}
        <div className="pointer-events-none absolute inset-x-3 top-3 flex items-center justify-between gap-2 sm:inset-x-4 sm:top-4">
          <div className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/75 px-3 py-1.5 backdrop-blur-md">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white">
              {zoom.toFixed(1)}× Zoom
            </span>
            {hasMultiple && (
              <span className="font-mono text-[10px] text-zinc-400">
                · {safeIdx + 1}/{images.length}
              </span>
            )}
          </div>

          <div className="pointer-events-auto flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleZoomOut}
              disabled={zoom <= 1}
              aria-label="Zoom out image"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-black/75 text-white backdrop-blur-md transition hover:border-white disabled:opacity-40"
            >
              <ZoomOut className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={handleZoomIn}
              disabled={zoom >= 2.4}
              aria-label="Zoom in image"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-black/75 text-white backdrop-blur-md transition hover:border-white disabled:opacity-40"
            >
              <ZoomIn className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={handleReset}
              aria-label="Reset image zoom"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-black/75 text-white backdrop-blur-md transition hover:border-white"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setFullscreenOpen(true)}
              aria-label="Open full-screen image inspection"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-black/75 text-white backdrop-blur-md transition hover:border-white"
            >
              <Maximize2 className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Prev / Next Gallery Arrows when multiple photos exist */}
        {hasMultiple && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/70 text-white transition hover:border-white"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next image"
              className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/70 text-white transition hover:border-white"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </>
        )}

        {/* Bottom Hint */}
        <div className="pointer-events-none absolute inset-x-4 bottom-3 flex justify-center sm:justify-end">
          <span className="rounded-full border border-white/10 bg-black/70 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-400">
            {zoom > 1 ? 'Drag to pan detail' : 'Tap + to zoom or expand full screen'}
          </span>
        </div>
      </div>

      {/* Thumbnail Strip — Only shown when a product has multiple real photographs */}
      {hasMultiple && (
        <div className="space-y-2">
          <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-400">
            Product Gallery ({images.length} Photographs)
          </span>
          <div className="flex flex-wrap gap-3">
            {images.map((imgUrl, idx) => {
              const active = idx === safeIdx;
              return (
                <button
                  key={`${imgUrl}-${idx}`}
                  type="button"
                  onClick={() => onChangeIndex(idx)}
                  aria-label={`View image ${idx + 1} of ${productName}`}
                  className={`overflow-hidden rounded-xl border transition ${
                    active
                      ? 'border-white ring-1 ring-white/50'
                      : 'border-white/10 opacity-75 hover:opacity-100'
                  }`}
                >
                  <ResponsiveImg
                    originalPath={imgUrl}
                    sizes="96px"
                    width={480}
                    height={360}
                    alt={`${productName} thumbnail ${idx + 1}`}
                    className="h-16 w-20 object-cover sm:h-20 sm:w-24"
                  />
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Full-Screen Inspection Lightbox */}
      {fullscreenOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Full-screen view of ${brandName} ${productName}`}
          className="fixed inset-0 z-50 flex flex-col bg-[#050507]/95 p-4 backdrop-blur-xl sm:p-8"
        >
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-400">
                {brandName}
              </span>
              <p className="font-display text-lg font-bold text-white">{productName}</p>
            </div>
            <div className="flex items-center gap-2">
              {hasMultiple && (
                <>
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous full-screen image"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-[#111114] text-white transition hover:border-white"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next full-screen image"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-[#111114] text-white transition hover:border-white"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </>
              )}
              <button
                type="button"
                onClick={() => setFullscreenOpen(false)}
                aria-label="Close full-screen inspection"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white text-black transition hover:bg-zinc-200"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="flex flex-1 items-center justify-center overflow-hidden py-6">
            <ResponsiveImg
              originalPath={currentSrc}
              preferFull={true}
              sizes="95vw"
              width={1000}
              height={750}
              loading="eager"
              alt={`${brandName} ${productName} full screen`}
              className="max-h-full max-w-full rounded-xl object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
};
