import React, { useEffect, useMemo, useState } from 'react';
import indiaMap from '@svg-maps/india';
import {
  ArrowDownRight,
  ArrowUpRight,
  MapPin,
  Menu,
  Play,
  X,
} from 'lucide-react';
import { siteContent } from './content/siteContent.js';
import { getYouTubeThumbnail } from './utils/youtube.js';

const navItems = [
  { label: 'Home', href: '#top' },
  { label: 'Explore India', href: '#explore-india' },
  { label: 'Journeys', href: '#journeys' },
  { label: 'Films', href: '#films' },
  { label: 'About', href: '#about' },
];

export function getVideo(videoId) {
  return (
    siteContent.videos.find((video) => video.id === videoId) ??
    siteContent.videos[0]
  );
}

export function journeyHref(videoId) {
  return `?journey=${encodeURIComponent(videoId)}`;
}

export function VideoImage({ video, eager = false, alt, className = '' }) {
  const [quality, setQuality] = useState('source');
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => {
    setQuality('source');
    setUnavailable(false);
  }, [video.id]);

  const source =
    quality === 'source'
      ? video.thumbnailUrl || getYouTubeThumbnail(video.id)
      : getYouTubeThumbnail(video.id, 'hqdefault');

  if (unavailable) {
    return (
      <div
        className={`thumbnail-fallback ${className}`}
        role="img"
        aria-label={alt || `${video.title} thumbnail unavailable`}
      >
        <span>Explore with Me</span>
        <small>Film still unavailable</small>
      </div>
    );
  }

  return (
    <img
      className={className}
      src={source}
      alt={alt || `${video.title} — Explore with Me film still`}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : 'auto'}
      decoding="async"
      onError={() =>
        quality === 'source' ? setQuality('fallback') : setUnavailable(true)
      }
    />
  );
}

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen);
    const closeOnEscape = (event) => event.key === 'Escape' && closeMenu();
    window.addEventListener('keydown', closeOnEscape);
    return () => {
      document.body.classList.remove('menu-open');
      window.removeEventListener('keydown', closeOnEscape);
    };
  }, [menuOpen]);

  return (
    <header className="site-header">
      <a className="brand" href="#top" onClick={closeMenu}>
        <span className="brand-seal" aria-hidden="true">
          E
        </span>
        <span>
          Explore <i>with Me</i>
        </span>
      </a>
      <nav
        className={menuOpen ? 'nav-links is-open' : 'nav-links'}
        aria-label="Primary navigation"
        id="primary-navigation"
      >
        {navItems.map((item) => (
          <a
            className="nav-link"
            href={item.href}
            key={item.href}
            onClick={closeMenu}
          >
            {item.label}
          </a>
        ))}
        <a
          className="nav-channel"
          href={siteContent.socials.youtube}
          target="_blank"
          rel="noreferrer"
          onClick={closeMenu}
        >
          YouTube <ArrowUpRight size={14} />
        </a>
        <a
          className="nav-instagram"
          href={siteContent.socials.instagram}
          target="_blank"
          rel="noreferrer"
          onClick={closeMenu}
        >
          Instagram
        </a>
      </nav>
      <button
        className="menu-toggle"
        type="button"
        aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
        aria-controls="primary-navigation"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? <X size={20} /> : <Menu size={20} />}
      </button>
    </header>
  );
}

export function Hero() {
  const heroVideo = getVideo(siteContent.heroVideoId);
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero-image">
        <VideoImage
          video={heroVideo}
          eager
          alt="A scene from the Chikkamagaluru travel film"
        />
      </div>
      <div className="hero-shade" />
      <div className="hero-content">
        <p className="eyebrow">
          <span className="eyebrow-rule" /> A visual journal from India
        </p>
        <h1 id="hero-title">
          India, as the road
          <br />
          <em>reveals it.</em>
        </h1>
        <p>
          Real journeys, local flavours and quieter corners of the country —
          told through films from the road.
        </p>
        <div className="hero-actions">
          <a className="button button-sand" href="#journeys">
            Explore Journeys <ArrowDownRight size={16} />
          </a>
          <a
            className="button button-film"
            href={heroVideo.url}
            target="_blank"
            rel="noreferrer"
          >
            <span className="play-small">
              <Play size={12} fill="currentColor" />
            </span>{' '}
            Watch Film
          </a>
        </div>
      </div>
      <div className="hero-note">
        <MapPin size={13} />
        <span>{heroVideo.destination}</span>
        <i>·</i>
        <span>
          {heroVideo.stateIds
            .map((id) => siteContent.mapStates[id]?.name)
            .filter(Boolean)
            .join(', ')}
        </span>
      </div>
      <a className="hero-scroll" href="#introduction">
        <span>Scroll to explore</span>
        <ArrowDownRight size={14} />
      </a>
    </section>
  );
}

function SectionHeading({ number, eyebrow, title, text, light = false }) {
  return (
    <div className={`section-heading${light ? ' section-heading-light' : ''}`}>
      <div className="section-heading-meta">
        <span className="section-number">{number}</span>
        <p className="eyebrow">{eyebrow}</p>
      </div>
      <h2>{title}</h2>
      {text && <p className="section-heading-text">{text}</p>}
    </div>
  );
}

export function Manifesto() {
  const scene = getVideo('e2FGMUJ-TYc');
  return (
    <section className="manifesto paper-section" id="introduction" data-reveal>
      <div className="manifesto-aside">
        <span className="eyebrow">A note from the road</span>
        <span className="editorial-mark">01 / THE JOURNAL</span>
      </div>
      <div className="manifesto-copy">
        <h2>
          There is always
          <br />
          more <em>around the bend.</em>
        </h2>
        <p>
          Explore with Me follows real journeys across India — from misty hill
          roads and old neighbourhoods to the places where a memorable meal
          begins. Each film starts with curiosity and keeps the story close to
          the road.
        </p>
        <a className="text-link" href="#explore-india">
          Find a place on the map <ArrowUpRight size={15} />
        </a>
      </div>
      <a
        className="manifesto-photo"
        href={scene.url}
        target="_blank"
        rel="noreferrer"
        aria-label="Watch the Munnar road trip film"
      >
        <VideoImage
          video={scene}
          alt="Munnar tea hills from an Explore with Me film"
        />
        <span className="photo-stamp">
          A film from the hills <ArrowUpRight size={14} />
        </span>
      </a>
    </section>
  );
}

export function IndiaExplorer() {
  const [selectedStateId, setSelectedStateId] = useState('ka');
  const [hoveredState, setHoveredState] = useState(null);
  const videosByState = useMemo(
    () =>
      siteContent.videos.reduce((result, video) => {
        video.stateIds.forEach((stateId) => {
          result[stateId] = [...(result[stateId] ?? []), video];
        });
        return result;
      }, {}),
    [],
  );
  const visitedStates = indiaMap.locations.filter(
    (location) => videosByState[location.id]?.length,
  );
  const selectedLocation = indiaMap.locations.find(
    (location) => location.id === selectedStateId,
  );
  const selectedVideos = videosByState[selectedStateId] ?? [];
  const selectedState = siteContent.mapStates[selectedStateId];

  return (
    <section
      className="explore-india paper-section"
      id="explore-india"
      data-reveal
    >
      <SectionHeading
        number="02"
        eyebrow="Explore India"
        title={
          <>
            A living map of
            <br />
            <em>the journeys so far.</em>
          </>
        }
        text="Select a highlighted state to see the films and places documented there."
      />
      <div className="atlas-layout">
        <div className="atlas-map-column">
          <div className="map-legend">
            <span>
              <i className="legend-visited" /> Films in the archive
            </span>
            <span>
              <i className="legend-unvisited" /> No verified film yet
            </span>
          </div>
          <div className="india-map-shell">
            <svg
              className="india-map"
              viewBox={indiaMap.viewBox}
              role="group"
              aria-label="Interactive map of India. Select a state to explore its films."
            >
              {indiaMap.locations.map((location) => {
                const count = videosByState[location.id]?.length ?? 0;
                const isSelected = location.id === selectedStateId;
                return (
                  <path
                    key={location.id}
                    d={location.path}
                    className={[
                      'state-path',
                      count ? 'has-films' : 'no-films',
                      isSelected ? 'is-selected' : '',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                    tabIndex={0}
                    role="button"
                    aria-pressed={isSelected}
                    aria-label={`${location.name}, ${count} ${count === 1 ? 'film' : 'films'}`}
                    onMouseEnter={() => setHoveredState(location)}
                    onMouseLeave={() => setHoveredState(null)}
                    onFocus={() => setHoveredState(location)}
                    onBlur={() => setHoveredState(null)}
                    onClick={() => setSelectedStateId(location.id)}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault();
                        setSelectedStateId(location.id);
                      }
                    }}
                  />
                );
              })}
            </svg>
            {hoveredState && (
              <div className="map-tooltip">
                <strong>{hoveredState.name}</strong>
                <span>{videosByState[hoveredState.id]?.length ?? 0} films</span>
              </div>
            )}
            <span className="map-credit">INDIA · JOURNEYS ON FILM</span>
          </div>
          <label className="state-select-label" htmlFor="state-select">
            Choose a state
          </label>
          <select
            className="state-select"
            id="state-select"
            value={selectedStateId}
            onChange={(event) => setSelectedStateId(event.target.value)}
          >
            {indiaMap.locations.map((location) => (
              <option value={location.id} key={location.id}>
                {location.name}
                {videosByState[location.id]?.length ? ' · films' : ''}
              </option>
            ))}
          </select>
          <div className="visited-state-list" aria-label="States with films">
            {visitedStates.map((state) => (
              <button
                type="button"
                className={state.id === selectedStateId ? 'is-active' : ''}
                key={state.id}
                onClick={() => setSelectedStateId(state.id)}
              >
                {state.name}
              </button>
            ))}
          </div>
        </div>
        <aside className="state-panel" aria-live="polite">
          <div className="state-panel-top">
            <span className="eyebrow">Selected region</span>
            <span>{String(selectedVideos.length).padStart(2, '0')} FILMS</span>
          </div>
          <h3>{selectedLocation?.name ?? 'India'}</h3>
          <p className="state-note">
            {selectedState?.note ??
              'No film in the verified archive is linked to this state yet.'}
          </p>
          <div className="state-panel-divider" />
          <h4>
            {selectedVideos.length
              ? 'From this region'
              : 'The map will keep growing'}
          </h4>
          {selectedVideos.length ? (
            <div className="state-video-list">
              {selectedVideos.slice(0, 4).map((video) => (
                <a
                  className="state-video"
                  href={journeyHref(video.id)}
                  data-journey-link
                  key={video.id}
                >
                  <span className="state-video-thumb">
                    <VideoImage
                      video={video}
                      alt={`${video.title} film still`}
                    />
                  </span>
                  <span className="state-video-copy">
                    <strong>{video.destination ?? video.title}</strong>
                    <small>{video.label}</small>
                  </span>
                  <ArrowUpRight size={15} />
                </a>
              ))}
            </div>
          ) : (
            <p className="state-empty">
              No verified Explore with Me film is connected to{' '}
              {selectedLocation?.name ?? 'this state'} yet.
            </p>
          )}
          {selectedVideos.length > 4 && (
            <a className="state-more" href="#films">
              See all {selectedVideos.length} films from {selectedLocation.name}{' '}
              <ArrowUpRight size={14} />
            </a>
          )}
        </aside>
      </div>
    </section>
  );
}

export function ExploredPlaces() {
  return (
    <section className="journeys paper-section" id="journeys" data-reveal>
      <SectionHeading
        number="03"
        eyebrow="Selected journeys"
        title={
          <>
            Seven stories.
            <br />
            <em>Many ways into India.</em>
          </>
        }
        text="The original featured journeys, kept together and matched to their public YouTube films."
      />
      <div className="journey-grid">
        {siteContent.journeys.map((journey, index) => (
          <a
            className={`journey-card journey-card-${index + 1}`}
            href={journeyHref(journey.id)}
            data-journey-link
            key={journey.id}
          >
            <VideoImage
              video={journey}
              alt={`${journey.destination} journey film still`}
            />
            <span className="journey-index">0{index + 1}</span>
            <span className="journey-card-copy">
              <small>
                {journey.stateIds
                  .map((id) => siteContent.mapStates[id]?.name)
                  .filter(Boolean)
                  .join(' · ')}{' '}
                <i> / </i>
                {journey.label}
              </small>
              <strong>{journey.destination}</strong>
              <em>
                Watch journey <ArrowUpRight size={14} />
              </em>
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}

export function FeaturedJourney() {
  const featured = getVideo(siteContent.featuredVideoId);
  return (
    <section className="featured-film sand-section" data-reveal>
      <div className="featured-copy">
        <p className="eyebrow">
          <span className="eyebrow-rule" /> Featured film
        </p>
        <span className="featured-location">
          {featured.stateIds
            .map((id) => siteContent.mapStates[id]?.name)
            .filter(Boolean)
            .join(' · ')}{' '}
          / {featured.label}
        </span>
        <h2>{featured.destination}</h2>
        <p className="featured-title">{featured.title}</p>
        <a
          className="button button-forest"
          href={journeyHref(featured.id)}
          data-journey-link
        >
          <span className="play-small">
            <Play size={12} fill="currentColor" />
          </span>{' '}
          Watch the film <ArrowUpRight size={15} />
        </a>
      </div>
      <a
        className="featured-image"
        href={journeyHref(featured.id)}
        data-journey-link
        aria-label={`Watch the ${featured.destination} film`}
      >
        <VideoImage
          video={featured}
          alt="Wayanad waterfalls and hills from an Explore with Me film"
        />
        <span className="featured-play">
          <Play size={18} fill="currentColor" />
        </span>
        <span className="featured-caption">
          EXPLORE WITH ME · ORIGINAL FILM
        </span>
      </a>
    </section>
  );
}

export function About() {
  const portrait = siteContent.creator?.portrait;
  return (
    <section className="about-section forest-section" id="about" data-reveal>
      <div className="creator-frame">
        {portrait ? (
          <img src={portrait} alt="Explore with Me creator" loading="lazy" />
        ) : (
          <div
            className="portrait-placeholder"
            role="img"
            aria-label="Creator portrait space"
          >
            <span className="portrait-corner portrait-corner-tl" />
            <span className="portrait-corner portrait-corner-tr" />
            <div className="portrait-monogram">
              E<span>W</span>
            </div>
            <span className="portrait-caption">A portrait from the road</span>
            <span className="portrait-note">EXPLORE WITH ME · CREATOR</span>
            <span className="portrait-corner portrait-corner-bl" />
            <span className="portrait-corner portrait-corner-br" />
          </div>
        )}
      </div>
      <div className="about-copy">
        <p className="eyebrow">Behind the journal</p>
        <h2>
          Every place
          <br />
          has a <em>point of view.</em>
        </h2>
        <p>
          Explore with Me is a travel channel and visual journal built around
          real journeys. The films follow the details that give a place its
          character — its streets, food, landscapes and layers of culture.
        </p>
        <p>
          The aim is simple: look closely, travel curiously, and bring the story
          back in a film.
        </p>
        <div className="about-links">
          <a
            className="text-link text-link-light"
            href={siteContent.socials.youtube}
            target="_blank"
            rel="noreferrer"
          >
            Meet me on YouTube <ArrowUpRight size={15} />
          </a>
          <a
            className="text-link text-link-light"
            href={siteContent.socials.instagram}
            target="_blank"
            rel="noreferrer"
          >
            Follow on Instagram <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </section>
  );
}

export function InstagramSection() {
  const frames = [
    'nqH-Ud87k-E',
    'DAtrMaRw12I',
    'XvvcGnWth7A',
    '4tmHjZxzG2c',
    '7CWQ89jMjEM',
  ].map(getVideo);
  return (
    <section
      className="frames-section stone-section"
      id="instagram"
      data-reveal
    >
      <div className="frames-header">
        <div>
          <p className="eyebrow">Frames from the journey</p>
          <h2>
            Moments from
            <br />
            <em>the films.</em>
          </h2>
        </div>
        <p>
          Film stills from Explore with Me’s YouTube journeys — not a live
          Instagram feed.
        </p>
      </div>
      <div className="frames-gallery">
        {frames.map((video, index) => (
          <a
            className={`frame frame-${index + 1}`}
            key={video.id}
            href={video.url}
            target="_blank"
            rel="noreferrer"
            aria-label={`Watch the ${video.destination} film`}
          >
            <VideoImage video={video} alt={`${video.destination} film still`} />
            <span>{video.destination}</span>
            <i>
              <ArrowUpRight size={15} />
            </i>
          </a>
        ))}
      </div>
      <div className="frames-actions">
        <a
          className="button button-forest"
          href={siteContent.socials.instagram}
          target="_blank"
          rel="noreferrer"
        >
          Instagram <ArrowUpRight size={15} />
        </a>
        <a
          className="text-link"
          href={siteContent.socials.youtube}
          target="_blank"
          rel="noreferrer"
        >
          Watch the films on YouTube <ArrowUpRight size={15} />
        </a>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-brand-block">
        <a className="brand footer-brand" href="#top">
          <span className="brand-seal" aria-hidden="true">
            E
          </span>
          <span>
            Explore <i>with Me</i>
          </span>
        </a>
        <p>A visual travel journal of real places and stories from the road.</p>
        <div className="footer-socials">
          <a
            href={siteContent.socials.youtube}
            target="_blank"
            rel="noreferrer"
          >
            YouTube <ArrowUpRight size={14} />
          </a>
          <a
            href={siteContent.socials.instagram}
            target="_blank"
            rel="noreferrer"
          >
            Instagram <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
      <nav aria-label="Footer navigation">
        {navItems.map((item) => (
          <a href={item.href} key={item.href}>
            {item.label}
          </a>
        ))}
      </nav>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Explore with Me</span>
        <span>India, one journey at a time.</span>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}
