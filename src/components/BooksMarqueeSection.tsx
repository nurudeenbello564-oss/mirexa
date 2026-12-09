import React, { useState } from 'react';
import { BOOKS_CATALOG } from '../data/catalog';

export const BooksMarqueeSection: React.FC = () => {
  const [isPaused, setIsPaused] = useState(false);
  const [failedCovers, setFailedCovers] = useState<Record<string, boolean>>({});

  const handleCoverError = (bookId: string) => {
    setFailedCovers((prev) => ({ ...prev, [bookId]: true }));
  };

  const renderTrackHalf = (prefix: string, ariaHidden: boolean) => (
    <div className="flex items-stretch" aria-hidden={ariaHidden}>
      {BOOKS_CATALOG.map((book) => {
        const hasError = Boolean(failedCovers[book.id]);

        return (
          <div
            key={`${prefix}-${book.id}`}
            className="w-[210px] sm:w-[230px] shrink-0 mr-7 flex"
          >
            <a
              href={`#/books/${book.id}`}
              tabIndex={ariaHidden ? -1 : 0}
              className="marquee-card group w-full text-left rounded-md bg-[#181818] p-3 border border-white/10 hover:border-[#FFA200]/70 hover:shadow-[0_24px_54px_-12px_rgba(0,0,0,0.85)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFA200] flex flex-col"
            >
              <div className="relative aspect-[2/3] w-full overflow-hidden rounded-[3px] bg-[#242424]">
                {!hasError ? (
                  <img
                    src={book.coverUrl}
                    alt={`${book.title} by ${book.authorName}`}
                    referrerPolicy="no-referrer"
                    onError={() => handleCoverError(book.id)}
                    className="h-full w-full object-cover object-center"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col justify-between bg-[#1F1F1F] p-4 text-white">
                    <span className="aod-mono-xs text-[#FFA200]">{book.authorName}</span>
                    <span className="text-base font-normal leading-snug">{book.title}</span>
                  </div>
                )}
              </div>

              <div className="mt-3.5 space-y-1">
                <h3 className="text-[18px] font-normal leading-tight tracking-[-0.02em] text-white line-clamp-1 group-hover:text-[#FFA200] transition-colors">
                  {book.title}
                </h3>
                <p className="aod-small-body text-[#B3B3B3] truncate">{book.authorName}</p>
              </div>
            </a>
          </div>
        );
      })}
    </div>
  );

  return (
    <section id="books" className="border-b border-white/10 bg-[#121212] pt-20 pb-12 md:pt-28 md:pb-16">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="aod-mono-s text-[#FFA200]">Represented Catalog</p>
            <h2 className="mt-3 text-balance aod-section-title text-white">
              Stories crafted for page and screen.
            </h2>
          </div>

          <a
            href="#/books"
            className="zenvora-btn zenvora-btn-outline min-h-[44px] self-start px-6 py-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFA200] sm:self-auto"
          >
            <span>Explore Full Catalog</span>
          </a>
        </div>
      </div>

      {/* Full-Width Infinite Left-Scrolling Marquee */}
      <div
        className="marquee-viewport mt-4"
        data-paused={isPaused ? 'true' : 'false'}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        aria-label="Scrolling showcase of Mirexa Group books"
      >
        <div
          className="marquee-track"
          style={{ '--marquee-duration': '95s' } as React.CSSProperties}
        >
          {renderTrackHalf('set-a', false)}
          {renderTrackHalf('set-b', true)}
        </div>
      </div>
    </section>
  );
};
