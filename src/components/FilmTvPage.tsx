import React from 'react';
import { ArrowRight, ArrowUpRight, Film } from 'lucide-react';
import { BOOKS_CATALOG, SCREEN_ADAPTATIONS, TEAM_MEMBERS } from '../data/catalog';
import { PageHero } from './PageHero';

export const FilmTvPage: React.FC = () => {
  const screenLead =
    TEAM_MEMBERS.find((member) => member.id === 'eleanor-whitaker') || TEAM_MEMBERS[0];

  return (
    <div className="bg-[#121212] text-white">
      <PageHero
        breadcrumbs={[
          { label: 'Home', href: '#/' },
          { label: 'Television & Film' },
        ]}
        eyebrow="Television & Film"
        title="Every book holds a screen vision."
        description="Mirexa Group represents authors and rights holders in film, television, and international dramatic rights."
        actions={
          <>
            <a
              href={`#/team/${screenLead.id}`}
              className="zenvora-btn zenvora-btn-outline min-h-[44px] px-5 py-3"
            >
              <span>Department Head: {screenLead.name}</span>
            </a>
            <a
              href="#/contact"
              className="zenvora-btn zenvora-btn-primary min-h-[44px] px-5 py-3"
            >
              <span>Discuss a Property</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </>
        }
      />

      <section className="border-b border-white/10 bg-[#121212] py-16 md:py-24">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-6">
            <div>
              <p className="aod-mono-s text-[#FFA200]">Adaptation Slate</p>
              <h2 className="mt-2 aod-section-title text-white">Selected Properties</h2>
            </div>
            <p className="aod-mono-xs text-[#8E8E8E] tabular-nums">
              {SCREEN_ADAPTATIONS.length} titles in development
            </p>
          </div>

          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {SCREEN_ADAPTATIONS.map((project) => {
              const sourceBook =
                BOOKS_CATALOG.find((book) => book.id === project.bookId) || BOOKS_CATALOG[0];

              return (
                <article
                  key={project.id}
                  className="flex flex-col justify-between rounded-md border border-white/10 bg-[#181818] p-5 transition-colors hover:border-[#FFA200]/60"
                >
                  <div className="space-y-4">
                    <div className="flex items-start gap-4">
                      <a
                        href={`#/books/${sourceBook.id}`}
                        className="shrink-0 overflow-hidden rounded-[3px] border border-white/10"
                      >
                        <img
                          src={sourceBook.coverUrl}
                          alt={sourceBook.title}
                          referrerPolicy="no-referrer"
                          className="h-28 w-20 object-cover transition-transform duration-300 hover:scale-105"
                        />
                      </a>
                      <div className="min-w-0 space-y-1.5">
                        <p className="inline-flex items-center gap-1.5 aod-mono-xs text-[#FFA200]">
                          <Film className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{project.format}</span>
                        </p>
                        <h3 className="aod-sub-title text-white">{project.title}</h3>
                        <p className="aod-mono-xs text-[#8E8E8E]">{project.stage}</p>
                      </div>
                    </div>

                    <p className="aod-small-body text-[#B3B3B3] leading-relaxed">{project.logline}</p>
                  </div>

                  <div className="mt-6 pt-3 border-t border-white/10 flex items-center justify-between gap-3">
                    <span className="aod-mono-xs text-[#8E8E8E] truncate">
                      {project.producerCredit}
                    </span>
                    <a
                      href={`#/books/${sourceBook.id}`}
                      className="inline-flex items-center gap-1 aod-mono-xs text-[#FFA200] shrink-0 hover:text-white transition-colors"
                    >
                      Source Book
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
