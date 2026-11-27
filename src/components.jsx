import React, { useEffect, useMemo, useState } from "react";
import indiaMap from "@svg-maps/india";
import { ArrowDown, ArrowUpRight, Menu, Play, Search, X } from "lucide-react";
import { siteContent } from "./content/siteContent.js";
import { getYouTubeThumbnail } from "./utils/youtube.js";
const navItems = [
  {
    label: "Home",
    href: "#top",
  },
  {
    label: "Explore India",
    href: "#explore-india",
  },
  {
    label: "Journeys",
    href: "#journeys",
  },
  {
    label: "Films",
    href: "#films",
  },
  {
    label: "About",
    href: "#about",
  },
];
function getVideo(videoId) {
  return (
    siteContent.videos.find((video) => video.id === videoId) ??
    siteContent.videos[0]
  );
}
export function VideoImage({ video, eager = false, className = "", alt }) {
  const [quality, setQuality] = useState("maxresdefault");
  const [unavailable, setUnavailable] = useState(false);
  return unavailable ? (
    <div
      className={`thumbnail-fallback ${className}`}
      role="img"
      aria-label={alt || "Explore with Me film thumbnail"}
    />
  ) : (
    <img
      className={className}
      src={getYouTubeThumbnail(video.id, quality)}
      alt={
        alt ||
        (video.destination
          ? `${video.destination} travel film thumbnail`
          : "Explore with Me film thumbnail")
      }
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
      decoding="async"
      onError={() =>
        quality === "maxresdefault"
          ? setQuality("hqdefault")
          : setUnavailable(true)
      }
    />
  );
}
export function PageLoader() {
  return (
    <div className="page-loader" aria-hidden="true">
      <div>
        <span>Explore</span>
        <span>with Me</span>
      </div>
      <i />
    </div>
  );
}
export function Cursor() {
  return (
    <div className="cursor" aria-hidden="true">
      <span />
    </div>
  );
}
export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen);
    const closeOnEscape = (event) =>
      event.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.classList.remove("menu-open");
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [menuOpen]);
  const closeMenu = () => setMenuOpen(false);
  return (
    <header className="site-header">
      <a className="brand" href="#top" onClick={closeMenu}>
        <span className="brand-mark">E</span>
        <span>
          Explore <i>with Me</i>
        </span>
      </a>
      <nav
        className={menuOpen ? "nav-links is-open" : "nav-links"}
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
        <div className="nav-socials">
          <a
            href={siteContent.socials.youtube}
            target="_blank"
            rel="noreferrer"
          >
            <Play size={14} /> YouTube
          </a>
          <a
            href={siteContent.socials.instagram}
            target="_blank"
            rel="noreferrer"
          >
            Instagram <ArrowUpRight size={14} />
          </a>
        </div>
      </nav>
      <button
        className="menu-toggle"
        type="button"
        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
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
  const heroVideo = getVideo("jiO-3RdbVGQ");
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero-image media-parallax">
        <VideoImage
          video={heroVideo}
          eager
          alt="Bengaluru food journey film still"
        />
      </div>
      <div className="hero-content" data-animate="section">
        <p className="eyebrow">
          <span className="eyebrow-line" /> A travel journal from India
        </p>
        <h1 id="hero-title">
          Not just places.
          <br />
          <em>Stories worth</em>
          <br />
          travelling for.
        </h1>
        <p>
          Discover India through unforgettable journeys, local food, beautiful
          landscapes, hidden gems and stories from the road.
        </p>
        <div className="actions">
          <a className="button primary" href="#explore-india">
            Explore Destinations <ArrowUpRight size={16} />
          </a>
          <a
            className="button hero-film"
            href={heroVideo.url}
            target="_blank"
            rel="noreferrer"
          >
            <span className="round-play">
              <Play size={13} fill="currentColor" />
            </span>{" "}
            Watch a film
          </a>
        </div>
      </div>
      <div className="hero-caption">
        <span>01 / A JOURNAL OF THE ROAD</span>
        <span>India&nbsp; · &nbsp;Travel, food &amp; culture</span>
      </div>
      <a
        className="scroll-cue"
        href="#introduction"
        aria-label="Scroll to introduction"
      >
        <span>Scroll to explore</span>
        <ArrowDown size={15} />
      </a>
    </section>
  );
}
export function Manifesto() {
  const intro = getVideo("DAtrMaRw12I");
  return (
    <section
      className="manifesto cream-section"
      id="introduction"
      data-animate="section"
    >
      <div className="manifesto-kicker">
        <span className="eyebrow">A note from the road</span>
        <span className="section-index">01 — 05</span>
      </div>
      <div className="manifesto-main">
        <h2>
          India, one journey
          <br />
          <em>at a time.</em>
        </h2>
        <p>
          Explore with Me is a visual travel journal built around real
          destinations and films from the channel. From winding hill roads to a
          memorable local meal, each story starts with the places and moments
          captured along the way.
        </p>
        <a className="text-link" href="#journeys">
          Meet the journeys <ArrowUpRight size={15} />
        </a>
      </div>
      <a
        className="intro-image"
        href={intro.url}
        target="_blank"
        rel="noreferrer"
        aria-label="Watch the Chikkamagaluru journey"
      >
        <VideoImage video={intro} alt="Chikkamagaluru journey film still" />
        <span className="image-note">
          On the road in Karnataka <ArrowUpRight size={14} />
        </span>
      </a>
    </section>
  );
}
function SectionIntro({ eyebrow, title, text, align = "split" }) {
  return (
    <div className={`section-intro ${align}`} data-animate="section">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {text ? <span>{text}</span> : null}
    </div>
  );
}
export function IndiaExplorer() {
  const [selectedStateId, setSelectedStateId] = useState("ka");
  const [hoveredState, setHoveredState] = useState(null);
  const videosByState = useMemo(
    () =>
      siteContent.videos.reduce((acc, video) => {
        if (video.stateId)
          acc[video.stateId] = [...(acc[video.stateId] ?? []), video];
        return acc;
      }, {}),
    [],
  );
  const selectedLocation = indiaMap.locations.find(
    (location) => location.id === selectedStateId,
  );
  const selectedVideos = videosByState[selectedStateId] ?? [];
  const selectedState = siteContent.mapStates[selectedStateId];
  const visitedStates = indiaMap.locations.filter(
    (location) => videosByState[location.id]?.length,
  );
  return (
    <section className="explore-india" id="explore-india">
      <SectionIntro
        eyebrow="Explore India · 02"
        title="A country of many stories."
        text="Choose a highlighted state to find the journeys documented there."
      />
      <div className="atlas-layout">
        <div className="atlas-map-column">
          <div className="atlas-legend">
            <span>
              <i /> Journeys in the archive
            </span>
            <span>
              <i className="legend-muted" /> Not yet explored
            </span>
          </div>
          <div className="india-map-shell" data-animate="map">
            <svg
              className="india-map"
              viewBox={indiaMap.viewBox}
              role="group"
              aria-label="Interactive map of India. Select a state to view journeys."
            >
              {indiaMap.locations.map((location) => {
                const journeys = videosByState[location.id] ?? [];
                const hasJourneys = journeys.length > 0;
                return (
                  <path
                    key={location.id}
                    d={location.path}
                    data-state-id={location.id}
                    className={[
                      "state-path",
                      hasJourneys ? "has-journeys" : "is-muted",
                      location.id === selectedStateId ? "is-selected" : "",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                    tabIndex={0}
                    role="button"
                    aria-pressed={location.id === selectedStateId}
                    aria-label={`${location.name}, ${journeys.length} ${journeys.length === 1 ? "journey" : "journeys"}`}
                    onMouseEnter={() => setHoveredState(location)}
                    onMouseLeave={() => setHoveredState(null)}
                    onFocus={() => setHoveredState(location)}
                    onBlur={() => setHoveredState(null)}
                    onClick={() => setSelectedStateId(location.id)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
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
                <span>
                  {videosByState[hoveredState.id]?.length ?? 0} documented
                  journeys
                </span>
              </div>
            )}
            <span className="map-caption">THE INDIAN SUBCONTINENT</span>
          </div>
          <label className="state-select-label" htmlFor="state-select">
            Explore a state
          </label>
          <select
            id="state-select"
            className="state-select"
            value={selectedStateId}
            onChange={(event) => setSelectedStateId(event.target.value)}
          >
            {indiaMap.locations.map((location) => (
              <option value={location.id} key={location.id}>
                {location.name}
                {videosByState[location.id]?.length ? " · journeys" : ""}
              </option>
            ))}
          </select>
          <div
            className="visited-states"
            aria-label="States with verified journeys"
          >
            {visitedStates.map((state) => (
              <button
                type="button"
                className={selectedStateId === state.id ? "is-active" : ""}
                key={state.id}
                onClick={() => setSelectedStateId(state.id)}
              >
                {state.name}
              </button>
            ))}
          </div>
        </div>
        <aside className="state-panel" aria-live="polite">
          <div className="panel-topline">
            <span className="eyebrow">Selected region</span>
            <span className="panel-count">
              {String(selectedVideos.length).padStart(2, "0")} FILM
              {selectedVideos.length === 1 ? "" : "S"}
            </span>
          </div>
          <h3>{selectedLocation?.name ?? "India"}</h3>
          <p className="state-description">
            {selectedState?.note ??
              "No verified Explore with Me video is connected to this state yet. Explore another highlighted region to discover documented journeys."}
          </p>
          <div className="state-panel-rule" />
          <h4>
            {selectedVideos.length
              ? "Journeys from this region"
              : "The journey continues"}
          </h4>
          <div className="state-journeys">
            {selectedVideos.length ? (
              selectedVideos.map((video) => (
                <a
                  href={video.url}
                  target="_blank"
                  rel="noreferrer"
                  key={video.id}
                >
                  <VideoImage
                    video={video}
                    alt={`${video.destination} journey`}
                  />
                  <span>
                    <strong>{video.destination}</strong>
                    <small>{video.label}</small>
                  </span>
                  <ArrowUpRight size={16} />
                </a>
              ))
            ) : (
              <p className="state-empty">
                No films from {selectedLocation?.name ?? "this state"} are in
                the verified archive yet.
              </p>
            )}
          </div>
        </aside>
      </div>
    </section>
  );
}
export function ExploredPlaces() {
  const journeys = siteContent.journeys.map((journey) => ({
    ...journey,
    video: getVideo(journey.videoId),
  }));
  return (
    <section className="journeys cream-section" id="journeys">
      <SectionIntro
        eyebrow="Journeys · 03"
        title="Real destinations. Real stories."
        text="Every place here is connected to a film from the channel."
      />
      <div className="journey-editorial">
        {journeys.map((journey, index) => (
          <a
            className={`journey-tile tile-${index + 1}`}
            href={journey.video.url}
            target="_blank"
            rel="noreferrer"
            key={journey.videoId}
            data-animate="image"
          >
            <VideoImage
              video={journey.video}
              alt={`${journey.destination}, ${journey.stateName} journey film`}
            />
            <span className="tile-number">0{index + 1}</span>
            <span className="tile-copy">
              <small>
                {journey.stateName} <i>·</i> {journey.label}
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
    <section className="featured-film">
      <div className="featured-copy" data-animate="section">
        <p className="eyebrow">
          <span className="eyebrow-line" /> Featured film
        </p>
        <span className="featured-overline">KERALA · NATURE JOURNEY</span>
        <h2>{featured.destination || featured.title}</h2>
        <p>
          A closer look at the landscapes and moments that make this journey
          memorable, told through the original film.
        </p>
        <a
          className="button primary"
          href={featured.url}
          target="_blank"
          rel="noreferrer"
        >
          Watch the film <ArrowUpRight size={16} />
        </a>
      </div>
      <a
        className="featured-image"
        href={featured.url}
        target="_blank"
        rel="noreferrer"
        data-animate="image"
        aria-label={`Watch ${featured.destination} film`}
      >
        <VideoImage video={featured} alt="Wayanad travel film thumbnail" />
        <span className="featured-play">
          <Play size={19} fill="currentColor" />
        </span>
        <span className="featured-image-label">
          EXPLORE WITH ME · ORIGINAL FILM
        </span>
      </a>
    </section>
  );
}
function FilmLink({ video, index }) {
  return (
    <a className="film-link" href={video.url} target="_blank" rel="noreferrer">
      <span className="film-image">
        <VideoImage
          video={video}
          alt={
            video.destination
              ? `${video.destination} film thumbnail`
              : "Explore with Me archive film"
          }
        />
        <span className="play-dot">
          <Play size={14} fill="currentColor" />
        </span>
      </span>
      <div className="film-details">
        <small>
          <span>{String(index + 1).padStart(2, "0")}</span>
          {video.category}
        </small>
        <strong>{video.destination || "Explore with Me — Travel Film"}</strong>
        <em>
          {video.destination
            ? `${video.stateName} · ${video.label}`
            : "From the channel archive"}
        </em>
      </div>
      <ArrowUpRight className="film-arrow" size={17} />
    </a>
  );
}
export function FilmArchive() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [query, setQuery] = useState("");
  const filteredVideos = useMemo(
    () =>
      siteContent.videos.filter((video) => {
        const matchesCategory =
          activeCategory === "All" || video.category === activeCategory;
        const haystack =
          `${video.destination} ${video.stateName} ${video.category} ${video.label}`.toLowerCase();
        return matchesCategory && haystack.includes(query.trim().toLowerCase());
      }),
    [activeCategory, query],
  );
  return (
    <section className="films" id="films">
      <SectionIntro
        eyebrow="The film archive · 04"
        title="Take the scenic route."
        text="Browse the real films, places and moments collected along the way."
      />
      <div className="archive-controls">
        <div className="filter-bar" aria-label="Film categories">
          {siteContent.categories.map((category) => (
            <button
              type="button"
              className={activeCategory === category ? "is-active" : ""}
              key={category}
              aria-pressed={activeCategory === category}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
        <label className="archive-search">
          <Search size={16} />
          <span className="sr-only">
            Search films by destination or category
          </span>
          <input
            type="search"
            placeholder="Search the archive"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
      </div>
      <p className="archive-result-count">
        {filteredVideos.length} {filteredVideos.length === 1 ? "film" : "films"}{" "}
        in the archive
      </p>
      {filteredVideos.length ? (
        <div className="archive-grid">
          {filteredVideos.map((video) => (
            <FilmLink
              video={video}
              index={siteContent.videos.indexOf(video)}
              key={video.id}
            />
          ))}
        </div>
      ) : (
        <div className="empty-filter">
          <span>Nothing on this route yet.</span>
          <p>Try another search or choose a different category.</p>
          <button
            type="button"
            className="text-link"
            onClick={() => {
              setQuery("");
              setActiveCategory("All");
            }}
          >
            Clear filters <ArrowUpRight size={15} />
          </button>
        </div>
      )}
    </section>
  );
}
export function About() {
  const aboutVideo = getVideo("DAtrMaRw12I");
  return (
    <section className="about" id="about">
      <div className="about-image" data-animate="image">
        <VideoImage
          video={aboutVideo}
          alt="A scene from the Chikkamagaluru travel film"
        />
        <span className="about-image-note">A moment from Chikkamagaluru</span>
      </div>
      <div className="about-copy" data-animate="section">
        <p className="eyebrow">The person behind the lens · 05</p>
        <h2>
          Every journey
          <br />
          <em>has a story.</em>
        </h2>
        <p>
          Explore with Me follows the curiosity that turns a place into a story:
          its roads, its food, its culture, and the small discoveries in
          between.
        </p>
        <p>
          This journal brings together the destinations covered in the channel’s
          films, so you can explore the places and then follow the journey on
          YouTube.
        </p>
        <strong>Travel · Food · Culture · The open road</strong>
        <div className="about-socials">
          <a
            className="text-link"
            href={siteContent.socials.youtube}
            target="_blank"
            rel="noreferrer"
          >
            Watch on YouTube <ArrowUpRight size={15} />
          </a>
          <a
            className="text-link"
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
  const stripVideos = [
    siteContent.videos[2],
    siteContent.videos[3],
    siteContent.videos[4],
    siteContent.videos[5],
    siteContent.videos[6],
  ];
  return (
    <section className="instagram-section cream-section" id="instagram">
      <div className="social-gallery">
        {stripVideos.map((video, index) => (
          <a
            className={`social-frame social-frame-${index + 1}`}
            key={video.id}
            href={video.url}
            target="_blank"
            rel="noreferrer"
            aria-label={`Watch the ${video.destination || "travel"} film`}
          >
            <VideoImage
              video={video}
              alt={
                video.destination
                  ? `${video.destination} film still`
                  : "Travel film still"
              }
            />
          </a>
        ))}
      </div>
      <div className="instagram-copy">
        <p className="eyebrow">Frames from the journey</p>
        <h2>
          A little more
          <br />
          <em>from the road.</em>
        </h2>
        <p>Follow along for more moments from Explore with Me.</p>
        <div className="actions">
          <a
            className="button primary"
            href={siteContent.socials.instagram}
            target="_blank"
            rel="noreferrer"
          >
            Instagram <ArrowUpRight size={15} />
          </a>
          <a
            className="button dark-outline"
            href={siteContent.socials.youtube}
            target="_blank"
            rel="noreferrer"
          >
            YouTube <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </section>
  );
}
export function FinalCTA() {
  return (
    <section className="final-cta" data-animate="section">
      <p className="eyebrow">
        <span className="eyebrow-line" /> Keep exploring
      </p>
      <h2>
        Let the next story
        <br />
        <em>take you somewhere.</em>
      </h2>
      <a className="button primary" href="#journeys">
        Find your next journey <ArrowUpRight size={16} />
      </a>
    </section>
  );
}
export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <a className="brand footer-brand" href="#top">
          <span className="brand-mark">E</span>
          <span>
            Explore <i>with Me</i>
          </span>
        </a>
        <p>
          A visual travel journal of real places, local flavours and stories
          from the road.
        </p>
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
        <span>© 2026 Explore with Me</span>
        <span>Made for the love of the journey.</span>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}
