import { Component, ErrorInfo, lazy, ReactNode, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { SNEAKERS } from './data/sneakers';
import { BRANDS } from './data/brands';
import { BrandId, CollectionTag, Sneaker, SneakerCategory } from './types/sneaker';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { SneakerShowroom } from './components/SneakerShowroom';
import { Footer } from './components/Footer';

const FeaturedCollection = lazy(() =>
  import('./components/FeaturedCollection').then((m) => ({ default: m.FeaturedCollection }))
);
const BrandShowcase = lazy(() =>
  import('./components/BrandShowcase').then((m) => ({ default: m.BrandShowcase }))
);
const EditorialVaultSections = lazy(() =>
  import('./components/EditorialVaultSections').then((m) => ({
    default: m.EditorialVaultSections,
  }))
);
const ProductDetail = lazy(() =>
  import('./components/ProductDetail').then((m) => ({ default: m.ProductDetail }))
);
const SocialHub = lazy(() =>
  import('./components/SocialHub').then((m) => ({ default: m.SocialHub }))
);

function isSocialPath(pathname: string): boolean {
  return pathname.replace(/\/+$/, '') === '/social';
}

function DeferredBelowFold({
  children,
  forceMount,
}: {
  children: ReactNode;
  forceMount: boolean;
}) {
  const [visible, setVisible] = useState(forceMount);
  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (forceMount) setVisible(true);
  }, [forceMount]);

  useEffect(() => {
    if (visible) return;
    const el = sentinelRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { rootMargin: '350px 0px' }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [visible]);

  return (
    <div ref={sentinelRef}>
      {visible ? children : <div className="h-48 bg-[#09090B]" aria-hidden="true" />}
    </div>
  );
}

class ShowroomErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean; message: string }
> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, message: error.message };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Showroom render boundary caught error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#09090B] px-6 text-center text-white">
          <p className="font-display text-2xl font-bold uppercase">
            SHOE BE DOO Display Interrupted
          </p>
          <p className="mt-2 max-w-md text-sm text-zinc-400">{this.state.message}</p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-6 rounded-full bg-white px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-black"
          >
            Reload Showroom
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

export function App() {
  const [selectedBrand, setSelectedBrand] = useState<BrandId | 'all'>('all');
  const [selectedCategory, setSelectedCategory] = useState<SneakerCategory>('All');
  const [selectedCollection, setSelectedCollection] = useState<CollectionTag | 'All'>('All');
  const [activeSneaker, setActiveSneaker] = useState<Sneaker | null>(null);
  const [isSocialRoute, setIsSocialRoute] = useState<boolean>(() =>
    typeof window !== 'undefined' ? isSocialPath(window.location.pathname) : false
  );
  const [forceMountBelow, setForceMountBelow] = useState(false);
  const savedScrollY = useRef(0);

  useEffect(() => {
    const onPopState = () => {
      const social = isSocialPath(window.location.pathname);
      setIsSocialRoute(social);
      if (social) setActiveSneaker(null);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    document.title = isSocialRoute
      ? 'SHOE BE DOO | Official Social Hub & Sneaker World'
      : 'SHOE BE DOO | Premium Sneaker Showroom';
  }, [isSocialRoute]);

  const navigateToSocial = () => {
    setActiveSneaker(null);
    if (!isSocialPath(window.location.pathname)) {
      window.history.pushState({}, '', '/social');
    }
    setIsSocialRoute(true);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const navigateBackToHome = () => {
    if (isSocialPath(window.location.pathname)) {
      window.history.pushState({}, '', '/');
    }
    setIsSocialRoute(false);
    setActiveSneaker(null);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const openSneakerDetail = (sneaker: Sneaker) => {
    if (!activeSneaker) {
      savedScrollY.current = window.scrollY;
    }
    setActiveSneaker(sneaker);
  };

  const closeSneakerDetail = () => {
    setActiveSneaker(null);
    requestAnimationFrame(() => {
      window.scrollTo({ top: savedScrollY.current, behavior: 'auto' });
    });
  };

  const scrollToSection = (sectionId: string) => {
    if (sectionId !== 'hero' && sectionId !== 'showroom') {
      setForceMountBelow(true);
    }
    const executeScroll = () => {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    };

    if (isSocialRoute) {
      window.history.pushState({}, '', '/');
      setIsSocialRoute(false);
      setActiveSneaker(null);
      setTimeout(executeScroll, 80);
    } else if (activeSneaker) {
      setActiveSneaker(null);
      setTimeout(executeScroll, 80);
    } else {
      setTimeout(executeScroll, 40);
    }
  };

  const handleSelectBrandFromShowcase = (brand: BrandId) => {
    setSelectedBrand(brand);
    setSelectedCategory('All');
    setSelectedCollection('All');
    scrollToSection('showroom');
  };

  const filteredCount = useMemo(() => {
    return SNEAKERS.filter((s) => {
      if (selectedBrand !== 'all' && s.brand !== selectedBrand) return false;
      if (selectedCategory !== 'All' && s.category !== selectedCategory) return false;
      if (selectedCollection !== 'All' && !s.collections.includes(selectedCollection)) return false;
      return true;
    }).length;
  }, [selectedBrand, selectedCategory, selectedCollection]);

  const activeBrandLabel =
    selectedBrand === 'all'
      ? null
      : BRANDS.find((b) => b.id === selectedBrand)?.name ?? null;

  const heroSneaker = useMemo(
    () => SNEAKERS.find((s) => s.id === 'JD-01') ?? SNEAKERS[0],
    []
  );

  return (
    <ShowroomErrorBoundary>
      <div className="min-h-screen bg-[#09090B] text-[#FAFAFA]">
        <Navbar
          onNavigate={scrollToSection}
          onOpenSocial={navigateToSocial}
          activeBrandLabel={activeBrandLabel}
          totalDisplayed={filteredCount}
          inDetailView={Boolean(activeSneaker)}
          inSocialView={isSocialRoute}
        />

        {isSocialRoute ? (
          <main>
            <Suspense
              fallback={
                <div className="flex min-h-screen items-center justify-center bg-[#09090B] pt-24">
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-400">
                    Loading Social Hub...
                  </span>
                </div>
              }
            >
              <SocialHub onBackToShowroom={navigateBackToHome} />
            </Suspense>
          </main>
        ) : activeSneaker ? (
          <main>
            <Suspense
              fallback={
                <div className="flex min-h-screen items-center justify-center bg-[#09090B] pt-24">
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-400">
                    Loading Gallery...
                  </span>
                </div>
              }
            >
              <ProductDetail
                sneaker={activeSneaker}
                allSneakers={SNEAKERS}
                onClose={closeSneakerDetail}
                onSelectSneaker={openSneakerDetail}
              />
            </Suspense>
          </main>
        ) : (
          <main>
            <HeroSection
              heroSneaker={heroSneaker}
              onExplore={() => scrollToSection('showroom')}
              onInspectHero={openSneakerDetail}
            />

            <SneakerShowroom
              sneakers={SNEAKERS}
              selectedBrand={selectedBrand}
              onSelectBrand={setSelectedBrand}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
              selectedCollection={selectedCollection}
              onSelectCollection={setSelectedCollection}
              onSelectSneaker={openSneakerDetail}
            />

            <DeferredBelowFold forceMount={forceMountBelow}>
              <Suspense fallback={null}>
                <FeaturedCollection
                  sneakers={SNEAKERS}
                  onSelectSneaker={openSneakerDetail}
                />
                <BrandShowcase
                  brands={BRANDS}
                  sneakers={SNEAKERS}
                  activeBrand={selectedBrand}
                  onSelectBrandInShowroom={handleSelectBrandFromShowcase}
                  onInspectSneaker={openSneakerDetail}
                />
                <EditorialVaultSections
                  sneakers={SNEAKERS}
                  onSelectSneaker={openSneakerDetail}
                  onExploreShowroom={() => scrollToSection('showroom')}
                />
              </Suspense>
            </DeferredBelowFold>
          </main>
        )}

        {!isSocialRoute && (
          <Footer
            onNavigate={scrollToSection}
            onSelectBrand={handleSelectBrandFromShowcase}
            onOpenSocial={navigateToSocial}
          />
        )}
      </div>
    </ShowroomErrorBoundary>
  );
}

export default App;
