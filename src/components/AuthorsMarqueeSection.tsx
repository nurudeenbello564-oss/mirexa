import React, { useState } from 'react';
import { AUTHORS_ROSTER } from '../data/catalog';

export const AuthorsMarqueeSection: React.FC = () => {
  const [isPaused, setIsPaused] = useState(false);
  const [failedPortraits, setFailedPortraits] = useState<Record<string, boolean>>({});

  const handleImageError = (authorId: string) => {
    setFailedPortraits((prev) => ({ ...prev, [authorId]: true }));
  };

  const renderTrackHalf = (prefix: string, ariaHidden: boolean) => (
    <div className="flex items-stretch" aria-hidden={ariaHidden}>
      {AUTHORS_ROSTER.map((author) => {
        const hasError = Boolean(failedPortraits[author.id]);
        const initials = author.name
          .split(' ')
          .map((part) => part[0])
          .join('');

        return (
          <div
            key={`${prefix}-${author.id}`}
            className="w-[228px] sm:w-[248px] shrink-0 mr-7 flex"
          >
            <a
              href={`#/authors/${author.id}`}
              tabIndex={ariaHidden ? -1 : 0}
              className="marquee-card group w-full text-left rounded-md bg-[#181818] p-3 border border-white/10 hover:border-[#FFA200]/70 hover:shadow-[0_24px_54px_-12px_rgba(0,0,0,0.85)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFA200] flex flex-col"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[3px] bg-[#242424]">
                {!hasError ? (
                  <img
                    src={author.portraitUrl}
                    alt={author.portraitAlt}
                    referrerPolicy="no-referrer"
                    onError={() => handleImageError(author.id)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-[#1F1F1F] text-white p-6 text-center">
                    <span className="aod-sub-title text-[#FFA200]">{initials}</span>
                    <span className="mt-2 aod-mono-xs text-[#B3B3B3]">{author.city}</span>
                  </div>
                )}
              </div>

              <div className="mt-3.5 space-y-1">
                <h3 className="text-[19px] font-normal leading-tight tracking-[-0.02em] text-white truncate group-hover:text-[#FFA200] transition-colors">
                  {author.name}
                </h3>
                <p className="aod-small-body text-[#B3B3B3] truncate">{author.role}</p>
              </div>
            </a>
          </div>
        );
      })}
    </div>
  );

  return (
    <section id="authors" className="border-b border-white/10 bg-[#0B0B0B] pt-20 pb-12 md:pt-28 md:pb-16">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="aod-mono-s text-[#FFA200]">Represented Authors</p>
            <h2 className="mt-3 text-balance aod-section-title text-white">
              Voices shaping contemporary thought.
            </h2>
          </div>

          <a
            href="#/authors"
            className="zenvora-btn zenvora-btn-outline min-h-[44px] self-start px-6 py-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFA200] sm:self-auto"
          >
            <span>All Authors</span>
          </a>
        </div>
      </div>

      {/* Matching Full-Width Infinite Left-Scrolling Marquee */}
      <div
        className="marquee-viewport mt-4"
        data-paused={isPaused ? 'true' : 'false'}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        aria-label="Scrolling showcase of Mirexa Group authors"
      >
        <div
          className="marquee-track"
          style={{ '--marquee-duration': '72s' } as React.CSSProperties}
        >
          {renderTrackHalf('authors-a', false)}
          {renderTrackHalf('authors-b', true)}
        </div>
      </div>
    </section>
  );
};
