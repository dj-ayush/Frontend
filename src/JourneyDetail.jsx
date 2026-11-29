import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Play,
  X,
} from 'lucide-react';
import { siteContent } from './content/siteContent.js';
import { journeyHref, VideoImage } from './components.jsx';

function stateLabels(video) {
  return video.stateIds
    .map((id) => siteContent.mapStates[id]?.name)
    .filter(Boolean);
}

function FilmStill({ video, onClick, index }) {
  return (
    <button
      className={`journey-gallery-item journey-gallery-item-${index + 1}`}
      type="button"
      onClick={onClick}
      aria-label={`Open film still ${index + 1}: ${video.title}`}
    >
      <VideoImage video={video} alt={`${video.title} — verified YouTube film still`} />
      <span>{video.destination ?? video.label}</span>
    </button>
  );
}

function FilmLightbox({ images, activeIndex, onChange, onClose }) {
  const closeRef = useRef(null);
  const previousFocus = useRef(null);
  const image = images[activeIndex];

  useEffect(() => {
    previousFocus.current = document.activeElement;
    const priorOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft') onChange((activeIndex - 1 + images.length) % images.length);
      if (event.key === 'ArrowRight') onChange((activeIndex + 1) % images.length);
      if (event.key === 'Tab') {
        const controls = Array.from(
          document.querySelectorAll('.journey-lightbox button:not([disabled])'),
        );
        if (controls.length < 2) return;
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = priorOverflow;
      window.removeEventListener('keydown', onKeyDown);
      previousFocus.current?.focus?.();
    };
  }, [activeIndex, images.length, onChange, onClose]);

  return (
    <div
      className="journey-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label="Film still gallery"
      onMouseDown={(event) => event.target === event.currentTarget && onClose()}
    >
      <button className="lightbox-close" ref={closeRef} type="button" onClick={onClose} aria-label="Close gallery">
        <X size={21} />
      </button>
      {images.length > 1 && (
        <button className="lightbox-arrow lightbox-previous" type="button" onClick={() => onChange((activeIndex - 1 + images.length) % images.length)} aria-label="Previous film still">
          <ChevronLeft />
        </button>
      )}
      <figure className="lightbox-figure">
        <VideoImage video={image} alt={`${image.title} — verified YouTube film still`} eager />
        <figcaption>
          <span>{image.destination ?? image.label}</span>
          <a href={image.url} target="_blank" rel="noreferrer">
            Watch this original film <ArrowUpRight size={15} />
          </a>
        </figcaption>
      </figure>
      {images.length > 1 && (
        <button className="lightbox-arrow lightbox-next" type="button" onClick={() => onChange((activeIndex + 1) % images.length)} aria-label="Next film still">
          <ChevronRight />
        </button>
      )}
      <span className="lightbox-count">{activeIndex + 1} / {images.length}</span>
    </div>
  );
}

export default function JourneyDetail({ videoId, onNavigate, onClose, onBackToJourneys }) {
  const video = siteContent.videos.find((item) => item.id === videoId);
  const [playing, setPlaying] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const playRef = useRef(null);

  const index = siteContent.videos.findIndex((item) => item.id === videoId);
  const regionNames = stateLabels(video ?? siteContent.videos[0]);
  const relatedVideos = useMemo(() => {
    if (!video) return [];
    const sameRegion = siteContent.videos.filter(
      (candidate) =>
        candidate.id !== video.id &&
        video.stateIds.some((id) => candidate.stateIds.includes(id)),
    );
    const recommendations = sameRegion.length
      ? sameRegion
      : siteContent.videos.filter(
          (candidate) =>
            candidate.id !== video.id && candidate.category === video.category,
        );
    return recommendations.slice(0, 4);
  }, [video]);
  const galleryVideos = useMemo(
    () => (video ? [video, ...relatedVideos.slice(0, 4)] : []),
    [relatedVideos, video],
  );

  useEffect(() => {
    setPlaying(false);
    setLightboxIndex(null);
  }, [videoId]);

  if (!video) {
    return (
      <main className="journey-not-found">
        <span className="eyebrow">Journey unavailable</span>
        <h1 id="journey-title" tabIndex={-1}>This film is not in the archive.</h1>
        <button className="text-link" type="button" onClick={onClose}>
          <ArrowLeft size={15} /> Return to Explore with Me
        </button>
      </main>
    );
  }

  const destination = video.destination ?? 'Explore with Me film';
  const previousVideo = index > 0 ? siteContent.videos[index - 1] : null;
  const nextVideo = index < siteContent.videos.length - 1 ? siteContent.videos[index + 1] : null;
  const summary = video.description || (video.destination
    ? `Explore ${destination} through this original ${video.category.toLowerCase()} film from Explore with Me.`
    : 'This original Explore with Me film is part of the archive; a destination has not been verified for it.');

  return (
    <main className="journey-detail" id="journey-detail" data-video-id={video.id}>
      <header className="journey-detail-header">
        <a className="brand" href="/" onClick={(event) => { event.preventDefault(); onClose(); }}>
          <span className="brand-seal" aria-hidden="true">E</span>
          <span>Explore <i>with Me</i></span>
        </a>
        <button type="button" className="journey-back-link" onClick={onClose}>
          <ArrowLeft size={15} /> Back to the journal
        </button>
      </header>

      <section className="journey-detail-hero" aria-labelledby="journey-title">
        <div className="journey-detail-hero-copy">
          <p className="eyebrow"><span className="eyebrow-rule" /> {video.category} / {video.label}</p>
          <h1 id="journey-title" tabIndex={-1}>{destination === 'Explore with Me film' ? video.title : destination}</h1>
          <p>{regionNames.length ? regionNames.join(' · ') : 'India · destination unverified'}</p>
        </div>
        <div className="journey-detail-artwork"><VideoImage video={video} eager alt={`${video.title} original YouTube cover artwork`} /><span>ORIGINAL FILM COVER · EXPLORE WITH ME</span></div>
        <button className="journey-hero-back" type="button" onClick={onBackToJourneys}>
          <ArrowLeft size={15} /> All journeys
        </button>
      </section>

      <div className="journey-detail-content">
        <section className="journey-story" aria-labelledby="journey-story-title">
          <div className="journey-story-aside">
            <span className="eyebrow">The journey</span>
            <span className="editorial-mark">FILM {String(index + 1).padStart(2, '0')} / {String(siteContent.videos.length).padStart(2, '0')}</span>
          </div>
          <div className="journey-story-copy">
            <h2 id="journey-story-title">A place, seen <em>through the film.</em></h2>
            <p className="journey-summary">{summary}</p>
            <div className="journey-facts">
              <div><span>Original title</span><strong>{video.title}</strong></div>
              <div><span>Destination</span><strong>{video.destination ?? 'Not verified'}</strong></div>
              <div><span>Region</span><strong>{regionNames.length ? regionNames.join(' · ') : 'Not verified'}</strong></div>
              <div><span>Category</span><strong>{video.category}</strong></div>
            </div>
          </div>
        </section>

        <section className="journey-watch" aria-labelledby="journey-watch-title">
          <div className="journey-subheading">
            <div><span className="eyebrow">The original film</span><h2 id="journey-watch-title">Watch the journey.</h2></div>
            <a href={video.url} target="_blank" rel="noreferrer">Open on YouTube <ArrowUpRight size={15} /></a>
          </div>
          <div className="journey-player">
            {playing ? (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`}
                title={video.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            ) : (
              <button className="journey-player-poster" type="button" ref={playRef} onClick={() => setPlaying(true)} aria-label={`Play ${video.title}`}>
                <VideoImage video={video} eager alt={`${video.title} video thumbnail`} />
                <span className="journey-player-play"><Play size={22} fill="currentColor" /></span>
                <span className="journey-player-caption">Play original film</span>
              </button>
            )}
          </div>
        </section>

        <section className="journey-gallery" aria-labelledby="journey-gallery-title">
          <div className="journey-subheading">
            <div><span className="eyebrow">From the channel</span><h2 id="journey-gallery-title">Film stills.</h2></div>
            <p>Verified stills from Explore with Me films. Select a frame to view it larger.</p>
          </div>
          <div className="journey-gallery-grid">
            {galleryVideos.map((image, galleryIndex) => (
              <FilmStill key={image.id} video={image} index={galleryIndex} onClick={() => setLightboxIndex(galleryIndex)} />
            ))}
          </div>
        </section>

        {relatedVideos.length > 0 && (
          <section className="journey-related" aria-labelledby="journey-related-title">
            <div className="journey-subheading">
              <div><span className="eyebrow">Keep exploring</span><h2 id="journey-related-title">More from {regionNames[0] ?? 'the archive'}.</h2></div>
              <a href="#journeys" onClick={(event) => { event.preventDefault(); onBackToJourneys(); }}>All featured journeys <ArrowUpRight size={15} /></a>
            </div>
            <div className="journey-related-grid">
              {relatedVideos.map((related) => (
                <a className="journey-related-card" href={journeyHref(related.id)} data-journey-link key={related.id}>
                  <span className="journey-related-image"><VideoImage video={related} alt={`${related.title} — YouTube film still`} /></span>
                  <span className="journey-related-meta">{related.stateIds.map((id) => siteContent.mapStates[id]?.name).filter(Boolean).join(' · ') || related.category}</span>
                  <strong>{related.destination ?? related.title}</strong>
                  <span className="journey-related-cta">Explore film <ArrowUpRight size={14} /></span>
                </a>
              ))}
            </div>
          </section>
        )}

        <nav className="journey-sequence" aria-label="Browse films">
          {previousVideo ? (
            <button type="button" onClick={() => onNavigate(previousVideo.id)}><ArrowLeft size={16} /><span><small>Previous film</small><strong>{previousVideo.destination ?? previousVideo.title}</strong></span></button>
          ) : <span />}
          {nextVideo ? (
            <button type="button" onClick={() => onNavigate(nextVideo.id)}><span><small>Next film</small><strong>{nextVideo.destination ?? nextVideo.title}</strong></span><ArrowRight size={16} /></button>
          ) : <span />}
        </nav>
      </div>

      <footer className="journey-detail-footer">
        <span>Explore with Me <i>·</i> Stories from the road</span>
        <button type="button" onClick={onBackToJourneys}><ArrowLeft size={14} /> Return to all journeys</button>
      </footer>

      {lightboxIndex !== null && (
        <FilmLightbox
          images={galleryVideos}
          activeIndex={lightboxIndex}
          onChange={setLightboxIndex}
          onClose={() => setLightboxIndex(null)}
        />
      )}
    </main>
  );
}
