import React, { useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { AUTHORS_ROSTER } from '../data/catalog';
import { PageHero } from './PageHero';

export const AuthorsPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredAuthors = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return AUTHORS_ROSTER;
    return AUTHORS_ROSTER.filter(
      (a) =>
        a.name.toLowerCase().includes(q) ||
        a.role.toLowerCase().includes(q) ||
        a.featuredTitle.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  return (
    <div className="bg-[#121212] text-white">
      <PageHero
        breadcrumbs={[{ label: 'Home', href: '#/' }, { label: 'Authors' }]}
        eyebrow="Authors"
        title="Authors"
        description="Novelists, historians, and cultural voices represented across film, television, and international editions."
        actions={
          <>
            <a
              href="#/film-and-tv"
              className="zenvora-btn zenvora-btn-primary min-h-[44px] px-5 py-3"
            >
              <span>Explore Film &amp; TV</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href="#/contact"
              className="zenvora-btn zenvora-btn-outline min-h-[44px] px-5 py-3"
            >
              <span>Discuss a Property</span>
            </a>
          </>
        }
      />

      <section className="border-b border-white/10 bg-[#121212] py-16 md:py-24">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <div className="mb-10 flex flex-col gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="aod-mono-xs text-[#8E8E8E] tabular-nums">
              {filteredAuthors.length} authors
            </p>

            <div className="relative w-full sm:w-72">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8E8E8E]"
                aria-hidden="true"
              />
              <label htmlFor="authors-search" className="sr-only">
                Search authors
              </label>
              <input
                id="authors-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search authors..."
                className="min-h-[42px] w-full rounded-full border border-white/15 bg-[#181818] pl-10 pr-4 aod-small-body text-white placeholder:text-[#757575] focus:border-[#FFA200] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {filteredAuthors.map((author) => (
              <a
                key={author.id}
                href={`#/authors/${author.id}`}
                className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFA200] rounded-sm"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[3px] bg-[#1D1D1D]">
                  <img
                    src={author.portraitUrl}
                    alt={author.portraitAlt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <h2 className="mt-4 text-[20px] font-normal leading-tight tracking-[-0.02em] text-white truncate group-hover:text-[#FFA200] transition-colors">
                  {author.name}
                </h2>
                <p className="mt-1 aod-small-body text-[#9A9A9A] truncate">{author.role}</p>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
