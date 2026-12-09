import React from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { BOOKS_CATALOG, TEAM_MEMBERS } from '../data/catalog';
import { PageHero } from './PageHero';

interface BookDetailPageProps {
  bookId: string;
}

export const BookDetailPage: React.FC<BookDetailPageProps> = ({ bookId }) => {
  const book = BOOKS_CATALOG.find((item) => item.id === bookId) || BOOKS_CATALOG[0];
  const commissioningLead =
    TEAM_MEMBERS.find((member) => member.featuredBookIds.includes(book.id)) || TEAM_MEMBERS[5];
  const relatedBooks = BOOKS_CATALOG.filter((b) => b.id !== book.id).slice(0, 4);

  return (
    <div className="bg-[#121212] text-white">
      <PageHero
        breadcrumbs={[
          { label: 'Home', href: '#/' },
          { label: 'Books', href: '#/books' },
          { label: book.title },
        ]}
        eyebrow={book.genre}
        title={book.title}
        description={book.subtitle}
        actions={
          <a href="#/books" className="zenvora-btn zenvora-btn-outline min-h-[44px] px-5 py-3">
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Catalog</span>
          </a>
        }
      />

      <section className="border-b border-white/10 bg-[#121212] py-16 md:py-24">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Framed Jacket Column */}
            <div className="lg:col-span-5">
              <div className="mx-auto max-w-sm aspect-[2/3] overflow-hidden rounded-[3px] bg-[#181818] shadow-[0_24px_48px_-12px_rgba(0,0,0,0.85)]">
                <img
                  src={book.coverUrl}
                  alt={`${book.title} cover edition`}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            {/* Editorial Synopsis Column (No Price) */}
            <div className="lg:col-span-7 space-y-8">
              <div className="space-y-3">
                <p className="aod-mono-s text-[#FFA200]">By {book.authorName}</p>
                <p className="aod-body text-[#E5E5E5] leading-relaxed">{book.synopsis}</p>
              </div>

              <div className="rounded-md border border-white/10 bg-[#181818] p-6 space-y-2">
                <p className="aod-mono-xs text-[#FFA200]">Excerpt</p>
                <p className="aod-body italic text-white leading-relaxed">“{book.excerpt}”</p>
              </div>

              <dl className="divide-y divide-white/10 border-y border-white/10">
                <div className="py-3.5 flex justify-between gap-4">
                  <dt className="aod-mono-xs text-[#8E8E8E]">Category</dt>
                  <dd className="aod-small-body text-white">{book.genre}</dd>
                </div>
                <div className="py-3.5 flex justify-between gap-4">
                  <dt className="aod-mono-xs text-[#8E8E8E]">Imprint</dt>
                  <dd className="aod-small-body text-white">{book.imprint}</dd>
                </div>
                <div className="py-3.5 flex justify-between gap-4">
                  <dt className="aod-mono-xs text-[#8E8E8E]">Extent</dt>
                  <dd className="aod-small-body tabular-nums text-white">{book.pages} pages</dd>
                </div>
              </dl>

              {/* Rights & Adaptation Actions */}
              <div className="flex flex-wrap gap-3">
                <a
                  href="#/film-and-tv"
                  className="zenvora-btn zenvora-btn-primary min-h-[44px] px-6 py-3"
                >
                  <span>Explore Film &amp; TV</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href="mailto:rights@mirexagroup.com"
                  className="zenvora-btn zenvora-btn-light min-h-[44px] px-6 py-3"
                >
                  <span>Discuss a Property</span>
                </a>
              </div>

              {/* Interlinked Rights Lead */}
              <div className="pt-2">
                <p className="aod-mono-xs text-[#8E8E8E] mb-3">Rights Representation</p>
                <a
                  href={`#/team/${commissioningLead.id}`}
                  className="group inline-flex items-center gap-4 rounded-md border border-white/10 bg-[#181818] p-3 pr-5 transition-colors hover:border-[#FFA200]"
                >
                  {commissioningLead.portraitUrl && (
                    <img
                      src={commissioningLead.portraitUrl}
                      alt={commissioningLead.name}
                      referrerPolicy="no-referrer"
                      className="h-14 w-12 rounded-[3px] object-cover object-top"
                    />
                  )}
                  <div>
                    <p className="aod-small-body text-white group-hover:text-[#FFA200] transition-colors">
                      {commissioningLead.name}
                    </p>
                    <p className="aod-mono-xs text-[#8E8E8E]">{commissioningLead.role}</p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#FFA200]" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Editions Cross-Link Grid */}
      <section className="border-b border-white/10 bg-[#0B0B0B] py-16 md:py-20">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <div className="mb-8 flex items-end justify-between gap-4">
            <h2 className="aod-sub-title text-white">More from Mirexa Group</h2>
            <a href="#/books" className="aod-mono-xs text-[#FFA200] hover:text-white transition-colors">
              View All →
            </a>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {relatedBooks.map((item) => (
              <a
                key={item.id}
                href={`#/books/${item.id}`}
                className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFA200]"
              >
                <div className="aspect-[2/3] overflow-hidden rounded-[3px] bg-[#181818]">
                  <img
                    src={item.coverUrl}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <h3 className="mt-3 aod-small-body text-white truncate group-hover:text-[#FFA200] transition-colors">
                  {item.title}
                </h3>
                <p className="aod-mono-xs text-[#8E8E8E] truncate">{item.authorName}</p>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
