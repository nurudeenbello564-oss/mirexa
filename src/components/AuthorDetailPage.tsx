import React from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { AUTHORS_ROSTER, TEAM_MEMBERS } from '../data/catalog';
import { PageHero } from './PageHero';

interface AuthorDetailPageProps {
  authorId: string;
}

export const AuthorDetailPage: React.FC<AuthorDetailPageProps> = ({ authorId }) => {
  const author = AUTHORS_ROSTER.find((item) => item.id === authorId) || AUTHORS_ROSTER[0];
  const commissioningEditor =
    TEAM_MEMBERS.find((member) => member.featuredAuthorIds.includes(author.id)) || TEAM_MEMBERS[0];
  const otherAuthors = AUTHORS_ROSTER.filter((a) => a.id !== author.id).slice(0, 4);

  return (
    <div className="bg-[#121212] text-white">
      <PageHero
        breadcrumbs={[
          { label: 'Home', href: '#/' },
          { label: 'Authors', href: '#/authors' },
          { label: author.name },
        ]}
        eyebrow={`${author.role} · ${author.city}`}
        title={author.name}
        description={author.notableNote}
        actions={
          <a href="#/authors" className="zenvora-btn zenvora-btn-outline min-h-[44px] px-5 py-3">
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>All Authors</span>
          </a>
        }
      />

      <section className="border-b border-white/10 bg-[#121212] py-16 md:py-24">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Portrait Column */}
            <div className="lg:col-span-5">
              <div className="aspect-[3/4] overflow-hidden rounded-[3px] bg-[#181818]">
                <img
                  src={author.portraitUrl}
                  alt={author.portraitAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>

            {/* Author Biography & Cross-Links Column */}
            <div className="lg:col-span-7 space-y-8">
              <div className="space-y-3">
                <p className="aod-mono-s text-[#FFA200]">Biography</p>
                <p className="aod-body text-[#E5E5E5] leading-relaxed">{author.bio}</p>
              </div>

              <div className="rounded-md border border-white/10 bg-[#181818] p-6 space-y-2">
                <p className="aod-mono-xs text-[#FFA200]">Featured Title</p>
                <h2 className="aod-sub-title text-white">{author.featuredTitle}</h2>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href="#/film-and-tv"
                  className="zenvora-btn zenvora-btn-primary min-h-[44px] px-6 py-3"
                >
                  <span>Explore Film &amp; TV</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href="#/contact"
                  className="zenvora-btn zenvora-btn-light min-h-[44px] px-6 py-3"
                >
                  <span>Discuss a Property</span>
                </a>
              </div>

              {/* Interlinked Team Representative */}
              <div className="pt-2 space-y-3">
                <p className="aod-mono-xs text-[#8E8E8E]">Representation</p>
                <a
                  href={`#/team/${commissioningEditor.id}`}
                  className="group inline-flex items-center gap-4 rounded-md border border-white/10 bg-[#181818] p-3 pr-5 transition-colors hover:border-[#FFA200]"
                >
                  {commissioningEditor.portraitUrl && (
                    <img
                      src={commissioningEditor.portraitUrl}
                      alt={commissioningEditor.name}
                      referrerPolicy="no-referrer"
                      className="h-14 w-12 rounded-[3px] object-cover object-top"
                    />
                  )}
                  <div>
                    <p className="aod-small-body text-white group-hover:text-[#FFA200] transition-colors">
                      {commissioningEditor.name}
                    </p>
                    <p className="aod-mono-xs text-[#8E8E8E]">{commissioningEditor.role}</p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#FFA200]" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* More Authors */}
      <section className="border-b border-white/10 bg-[#0B0B0B] py-16 md:py-20">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <div className="mb-8 flex items-end justify-between gap-4">
            <h2 className="aod-sub-title text-white">More Authors</h2>
            <a
              href="#/authors"
              className="aod-mono-xs text-[#FFA200] hover:text-white transition-colors"
            >
              All Authors →
            </a>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {otherAuthors.map((item) => (
              <a
                key={item.id}
                href={`#/authors/${item.id}`}
                className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFA200]"
              >
                <div className="aspect-[3/4] overflow-hidden rounded-[3px] bg-[#181818]">
                  <img
                    src={item.portraitUrl}
                    alt={item.portraitAlt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <h3 className="mt-3 aod-small-body text-white group-hover:text-[#FFA200] transition-colors">
                  {item.name}
                </h3>
                <p className="aod-mono-xs text-[#8E8E8E] truncate">{item.role}</p>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
