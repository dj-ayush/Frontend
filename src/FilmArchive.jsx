import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Play, Search } from 'lucide-react';
import { siteContent } from './content/siteContent.js';
import { journeyHref, VideoImage } from './components.jsx';

const stateNames = siteContent.mapStates;
const destinations = [
  ...new Set(
    siteContent.videos.map((video) => video.destination).filter(Boolean),
  ),
].sort((a, b) => a.localeCompare(b));
const visitedStateIds = [
  ...new Set(siteContent.videos.flatMap((video) => video.stateIds)),
];

function ArchiveHeading() {
  return (
    <header className="archive-heading">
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
        Public titles and stills from the channel, with place details shown only
        where the video metadata supports them.
      </p>
    </header>
  );
}

function FilmCard({ video, index }) {
  const region = video.stateIds
    .map((id) => stateNames[id]?.name)
    .filter(Boolean)
    .join(' · ');
  return (
    <a
      className="archive-card"
      href={journeyHref(video.id)}
      data-journey-link
    >
      <span className="archive-card-image">
        <VideoImage video={video} alt={`${video.title} — YouTube thumbnail`} />
        <span className="archive-play">
          <Play size={15} fill="currentColor" />
        </span>
        <span className="archive-number">
          {String(index + 1).padStart(2, '0')}
        </span>
      </span>
      <span className="archive-card-copy">
        <span className="archive-card-meta">
          <i>{video.category}</i>
          <span>{video.label}</span>
        </span>
        <strong>{video.title}</strong>
        {video.destination ? (
          <span className="archive-destination">
            {video.destination}
            {region ? ` · ${region}` : ''}
          </span>
        ) : (
          <span className="archive-destination">Destination unverified</span>
        )}
        <span className="archive-card-link">
          Watch on YouTube <ArrowUpRight size={14} />
        </span>
      </span>
    </a>
  );
}

export function FilmArchive() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [stateFilter, setStateFilter] = useState('All regions');
  const [destinationFilter, setDestinationFilter] =
    useState('All destinations');

  const filteredVideos = useMemo(
    () =>
      siteContent.videos.filter((video) => {
        const matchesCategory =
          activeCategory === 'All' || video.category === activeCategory;
        const matchesState =
          stateFilter === 'All regions' || video.stateIds.includes(stateFilter);
        const matchesDestination =
          destinationFilter === 'All destinations' ||
          video.destination === destinationFilter;
        const searchText =
          `${video.title} ${video.destination ?? ''} ${video.category} ${video.label} ${video.stateIds.map((id) => stateNames[id]?.name).join(' ')}`.toLowerCase();
        return (
          matchesCategory &&
          matchesState &&
          matchesDestination &&
          searchText.includes(query.trim().toLowerCase())
        );
      }),
    [activeCategory, destinationFilter, query, stateFilter],
  );

  const clearFilters = () => {
    setActiveCategory('All');
    setQuery('');
    setStateFilter('All regions');
    setDestinationFilter('All destinations');
  };

  return (
    <section className="films paper-section" id="films" data-reveal>
      <ArchiveHeading />
      <div className="archive-toolbar">
        <div
          className="archive-categories"
          aria-label="Filter films by category"
        >
          {siteContent.categories.map((category) => (
            <button
              type="button"
              key={category}
              className={activeCategory === category ? 'is-active' : ''}
              aria-pressed={activeCategory === category}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
        <label className="archive-search">
          <Search size={17} />
          <span className="sr-only">Search the film archive</span>
          <input
            type="search"
            placeholder="Search titles or places"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
      </div>
      <div className="archive-selects">
        <label>
          Region
          <select
            value={stateFilter}
            onChange={(event) => setStateFilter(event.target.value)}
          >
            <option>All regions</option>
            {visitedStateIds.map((id) => (
              <option value={id} key={id}>
                {stateNames[id]?.name ?? id}
              </option>
            ))}
          </select>
        </label>
        <label>
          Destination
          <select
            value={destinationFilter}
            onChange={(event) => setDestinationFilter(event.target.value)}
          >
            <option>All destinations</option>
            {destinations.map((destination) => (
              <option key={destination}>{destination}</option>
            ))}
          </select>
        </label>
        <p className="archive-result-count">
          {filteredVideos.length}{' '}
          {filteredVideos.length === 1 ? 'film' : 'films'} ·{' '}
          {siteContent.videos.length} in the collection
        </p>
      </div>
      {filteredVideos.length ? (
        <div className="archive-grid">
          {filteredVideos.map((video) => (
            <FilmCard
              video={video}
              index={siteContent.videos.indexOf(video)}
              key={video.id}
            />
          ))}
        </div>
      ) : (
        <div className="archive-empty">
          <span>No films on this route yet.</span>
          <p>Try a different title, place or filter.</p>
          <button type="button" className="text-link" onClick={clearFilters}>
            Clear filters <ArrowUpRight size={14} />
          </button>
        </div>
      )}
    </section>
  );
}

export default FilmArchive;
