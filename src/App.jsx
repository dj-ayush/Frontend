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
import JourneyDetail from './JourneyDetail.jsx';
import { siteContent } from './content/siteContent.js';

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

        let revealObserver;
        const context = gsap.context(() => {
          const animateReveals = (scope = rootRef.current) => {
            const sections = [];
            if (scope.matches?.('[data-reveal]')) sections.push(scope);
            sections.push(...(scope.querySelectorAll?.('[data-reveal]') ?? []));
            sections.forEach((section) => {
              if (section.dataset.revealReady) return;
              section.dataset.revealReady = 'true';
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
          };

          animateReveals();
          const observer = new MutationObserver((mutations) => {
            let addedReveal = false;
            mutations.forEach((mutation) =>
              mutation.addedNodes.forEach((node) => {
                if (node.nodeType !== Node.ELEMENT_NODE) return;
                const hasReveal =
                  node.matches?.('[data-reveal]') ||
                  Boolean(node.querySelector?.('[data-reveal]'));
                if (!hasReveal) return;
                context.add(() => animateReveals(node));
                addedReveal = true;
              }),
            );
            if (addedReveal) ScrollTrigger.refresh();
          });
          observer.observe(rootRef.current, { childList: true, subtree: true });
          revealObserver = observer;
        }, rootRef.current);

        revert = () => {
          revealObserver?.disconnect();
          context.revert();
        };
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
  const homeScroll = useRef(0);
  const journeyTrigger = useRef(null);
  const returnSection = useRef(null);
  const [journeyId, setJourneyId] = useState(() =>
    new URLSearchParams(window.location.search).get('journey'),
  );
  useHeaderState(rootRef);
  useMotion(rootRef);

  useEffect(() => {
    const openJourney = (event) => {
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest('[data-journey-link]');
      if (!link || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (!journeyId) {
        homeScroll.current = window.scrollY;
        journeyTrigger.current = link;
      }
      const url = new URL(link.href, window.location.href);
      window.history.pushState({ journey: true }, '', url);
      setJourneyId(url.searchParams.get('journey'));
    };
    const syncJourney = () => {
      const nextId = new URLSearchParams(window.location.search).get('journey');
      setJourneyId(nextId);
      if (!nextId) returnSection.current = null;
    };
    document.addEventListener('click', openJourney);
    window.addEventListener('popstate', syncJourney);
    return () => {
      document.removeEventListener('click', openJourney);
      window.removeEventListener('popstate', syncJourney);
    };
  }, [journeyId]);

  const navigateJourney = (nextId) => {
    const url = new URL(window.location.href);
    url.searchParams.set('journey', nextId);
    window.history.pushState({ journey: true }, '', url);
    setJourneyId(nextId);
  };

  const closeJourney = (sectionId) => {
    const url = new URL(window.location.href);
    url.searchParams.delete('journey');
    window.history.replaceState({}, '', `${url.pathname}${url.search}${url.hash}`);
    returnSection.current = sectionId ?? null;
    setJourneyId(null);
  };

  useEffect(() => {
    const video = siteContent.videos.find((item) => item.id === journeyId);
    document.title = video
      ? `${video.destination ?? video.title} | Explore with Me`
      : 'Explore with Me — A visual travel journal from India';
    if (journeyId) {
      window.scrollTo(0, 0);
      requestAnimationFrame(() =>
        document.getElementById('journey-title')?.focus({ preventScroll: true }),
      );
    } else {
      requestAnimationFrame(() => {
        const sectionId = returnSection.current;
        if (sectionId)
          document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
        else window.scrollTo(0, homeScroll.current);
        journeyTrigger.current?.focus({ preventScroll: true });
        returnSection.current = null;
      });
    }
  }, [journeyId]);

  return (
    <div className="site-shell" ref={rootRef}>
      <div hidden={Boolean(journeyId)}>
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
      {journeyId && (
        <JourneyDetail
          videoId={journeyId}
          onNavigate={navigateJourney}
          onClose={() => closeJourney()}
          onBackToJourneys={() => closeJourney('journeys')}
        />
      )}
    </div>
  );
}
