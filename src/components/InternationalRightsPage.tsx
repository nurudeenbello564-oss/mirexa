import React from 'react';
import { ArrowRight, ArrowUpRight, Globe } from 'lucide-react';
import { BOOK_FAIRS, BOOKS_CATALOG, TEAM_MEMBERS } from '../data/catalog';
import { PageHero } from './PageHero';

export const InternationalRightsPage: React.FC = () => {
  const rightsTeam = TEAM_MEMBERS.filter(
    (m) => m.id === 'marcus-holloway' || m.id === 'hannah-kowalski' || m.id === 'genevieve-sinclair'
  );
  const featuredRightsBooks = BOOKS_CATALOG.slice(0, 6);

  return (
    <div className="bg-[#121212] text-white">
      <PageHero
        breadcrumbs={[
          { label: 'Home', href: '#/' },
          { label: 'International Rights' },
        ]}
        eyebrow="International Rights"
        title="Our authors. A world of possibilities."
        description="Mirexa Group represents translation, co-edition, and audio rights across 19 languages worldwide."
        actions={
          <>
            <a
              href="mailto:rights@mirexagroup.com"
              className="zenvora-btn zenvora-btn-primary min-h-[44px] px-6 py-3"
            >
              <span>Discuss a Property</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href="#/film-and-tv"
              className="zenvora-btn zenvora-btn-outline min-h-[44px] px-6 py-3"
            >
              <span>Explore Film &amp; TV</span>
            </a>
          </>
        }
      />

      {/* Book Fairs & Territories */}
      <section className="border-b border-white/10 bg-[#121212] py-16 md:py-24">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5 space-y-5">
              <p className="inline-flex items-center gap-2 aod-mono-s text-[#FFA200]">
                <Globe className="h-4 w-4" aria-hidden="true" />
                <span>2026 Fair Calendar</span>
              </p>
              <h2 className="aod-section-title text-white">Frankfurt, London, and Bologna.</h2>
            </div>

            <div className="lg:col-span-7 divide-y divide-white/10 border-y border-white/10">
              {BOOK_FAIRS.map((fair) => (
                <div
                  key={fair.event}
                  className="py-6 grid grid-cols-1 gap-2 sm:grid-cols-12 sm:items-center"
                >
                  <div className="sm:col-span-3 aod-mono-s text-[#FFA200]">{fair.season}</div>
                  <div className="sm:col-span-6 space-y-1">
                    <h3 className="aod-body text-white">{fair.event}</h3>
                    <p className="aod-mono-xs text-[#8E8E8E]">{fair.city}</p>
                  </div>
                  <div className="sm:col-span-3 sm:text-right aod-mono-xs text-[#B3B3B3]">
                    {fair.stand}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Rights Team Cross-Links */}
      <section className="border-b border-white/10 bg-[#0B0B0B] py-16 md:py-20">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="aod-mono-s text-[#FFA200]">Rights Leadership</p>
              <h2 className="mt-2 aod-sub-title text-white">Our International Rights Team</h2>
            </div>
            <a href="#/team" className="aod-mono-xs text-[#FFA200] hover:text-white transition-colors">
              Full Team Directory →
            </a>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {rightsTeam.map((member) => (
              <a
                key={member.id}
                href={`#/team/${member.id}`}
                className="group flex items-center gap-4 rounded-md border border-white/10 bg-[#181818] p-4 transition-colors hover:border-[#FFA200]"
              >
                {member.portraitUrl && (
                  <img
                    src={member.portraitUrl}
                    alt={member.name}
                    referrerPolicy="no-referrer"
                    className="h-20 w-16 shrink-0 rounded-[3px] object-cover object-top"
                  />
                )}
                <div className="min-w-0 flex-1 space-y-1">
                  <h3 className="aod-body text-white truncate group-hover:text-[#FFA200] transition-colors">
                    {member.name}
                  </h3>
                  <p className="aod-mono-xs text-[#8E8E8E] truncate">{member.role}</p>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#FFA200] shrink-0" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Rights Highlights Catalog Links */}
      <section className="border-b border-white/10 bg-[#121212] py-16 md:py-20">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <div className="mb-8 flex items-end justify-between gap-4">
            <h2 className="aod-sub-title text-white">Featured Translation List</h2>
            <a href="#/books" className="aod-mono-xs text-[#FFA200] hover:text-white transition-colors">
              All Titles →
            </a>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredRightsBooks.map((book) => (
              <a
                key={book.id}
                href={`#/books/${book.id}`}
                className="group flex items-center gap-4 rounded-md border border-white/10 bg-[#181818] p-3.5 transition-colors hover:border-[#FFA200]"
              >
                <img
                  src={book.coverUrl}
                  alt={book.title}
                  referrerPolicy="no-referrer"
                  className="h-24 w-16 shrink-0 rounded-[2px] object-cover"
                />
                <div className="min-w-0 space-y-1">
                  <h3 className="aod-body text-white truncate group-hover:text-[#FFA200] transition-colors">
                    {book.title}
                  </h3>
                  <p className="aod-small-body text-[#B3B3B3] truncate">{book.authorName}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
