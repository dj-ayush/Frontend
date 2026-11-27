import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  About,
  ExploredPlaces,
  FeaturedJourney,
  Footer,
  Header,
  Hero,
  IndiaExplorer,
  InstagramSection,
  Manifesto,
} from './components.jsx';

const FilmArchive = lazy(() => import('./FilmArchive.jsx'));

function useHeaderState(rootRef) {
  useEffect(() => {
    const update = () =>
      rootRef.current?.classList.toggle('nav-solid', window.scrollY > 24);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [rootRef]);
}

function useMotion(rootRef) {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches)
      return undefined;

    let active = true;
    let revert = () => {};
    let refreshTimer;

    Promise.all([import('gsap'), import('gsap/ScrollTrigger')])
      .then(([gsapModule, triggerModule]) => {
        if (!active) return;
        const gsap = gsapModule.default;
        const ScrollTrigger = triggerModule.ScrollTrigger;
        gsap.registerPlugin(ScrollTrigger);

        const context = gsap.context(() => {
          gsap.utils.toArray('[data-reveal]').forEach((section) => {
            gsap.fromTo(
              section,
              { opacity: 0, y: 18 },
              {
                opacity: 1,
                y: 0,
                duration: 0.55,
                ease: 'power2.out',
                immediateRender: false,
                scrollTrigger: {
                  trigger: section,
                  start: 'top 88%',
                  once: true,
                },
              },
            );
          });
        }, rootRef.current);

        revert = () => context.revert();
        refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 150);
      })
      .catch(() => {
        // The page remains fully visible if animation code is unavailable.
      });

    return () => {
      active = false;
      window.clearTimeout(refreshTimer);
      revert();
    };
  }, [rootRef]);
}

function ArchivePlaceholder({ innerRef, onOpen = () => {} }) {
  return (
    <section
      className="films paper-section film-placeholder"
      id="films"
      ref={innerRef}
    >
      <div className="archive-heading-meta">
        <span className="section-number">05</span>
        <p className="eyebrow">The film archive</p>
      </div>
      <h2>
        Find the film
        <br />
        <em>that takes you there.</em>
      </h2>
      <p className="section-heading-text">
        Browse 31 films from the road, from hill towns and local food to
        heritage walks and scenic drives.
      </p>
      <button className="text-link" type="button" onClick={onOpen}>
        Open the film archive <ArrowUpRight size={14} />
      </button>
    </section>
  );
}

function LazyArchive() {
  const [shouldLoad, setShouldLoad] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const element = containerRef.current;
    if (!element || !('IntersectionObserver' in window)) {
      setShouldLoad(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: '1000px 0px' },
    );
    observer.observe(element);
    const openArchive = () => setShouldLoad(true);
    element.addEventListener('archive-open', openArchive);
    return () => {
      observer.disconnect();
      element.removeEventListener('archive-open', openArchive);
    };
  }, []);

  return shouldLoad ? (
    <Suspense
      fallback={<ArchivePlaceholder innerRef={null} onOpen={() => {}} />}
    >
      <FilmArchive />
    </Suspense>
  ) : (
    <ArchivePlaceholder
      innerRef={containerRef}
      onOpen={() => setShouldLoad(true)}
    />
  );
}

export default function App() {
  const rootRef = useRef(null);
  useHeaderState(rootRef);
  useMotion(rootRef);

  return (
    <div className="site-shell" ref={rootRef}>
      <Header />
      <main>
        <Hero />
        <Manifesto />
        <IndiaExplorer />
        <ExploredPlaces />
        <FeaturedJourney />
        <LazyArchive />
        <About />
        <InstagramSection />
      </main>
      <Footer />
    </div>
  );
}
