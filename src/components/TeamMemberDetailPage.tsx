import React from 'react';
import { ArrowLeft, Mail } from 'lucide-react';
import { AUTHORS_ROSTER, BOOKS_CATALOG, TEAM_MEMBERS } from '../data/catalog';
import { PageHero } from './PageHero';

interface TeamMemberDetailPageProps {
  memberId: string;
}

export const TeamMemberDetailPage: React.FC<TeamMemberDetailPageProps> = ({ memberId }) => {
  const member = TEAM_MEMBERS.find((item) => item.id === memberId) || TEAM_MEMBERS[0];
  const memberBooks = BOOKS_CATALOG.filter((b) => member.featuredBookIds.includes(b.id));
  const memberAuthors = AUTHORS_ROSTER.filter((a) => member.featuredAuthorIds.includes(a.id));

  return (
    <div className="bg-[#121212] text-white">
      <PageHero
        breadcrumbs={[
          { label: 'Home', href: '#/' },
          { label: 'Our Team', href: '#/team' },
          { label: member.name },
        ]}
        eyebrow="Our Team"
        title={member.name}
        description={member.role}
        actions={
          <a href="#/team" className="zenvora-btn zenvora-btn-outline min-h-[44px] px-5 py-3">
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to team</span>
          </a>
        }
      />

      <section className="border-b border-white/10 bg-[#121212] py-16 md:py-24">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            {member.portraitUrl && (
              <div className="lg:col-span-4">
                <div className="aspect-[3/4] overflow-hidden rounded-[3px] bg-[#181818]">
                  <img
                    src={member.portraitUrl}
                    alt={member.name}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </div>
            )}

            <div className={`${member.portraitUrl ? 'lg:col-span-8' : 'lg:col-span-9'} space-y-8`}>
              <p className="aod-body text-[#E5E5E5] leading-relaxed">{member.bio}</p>

              <p className="aod-small-body text-[#8E8E8E]">
                Please note: {member.name.split(' ')[0]} corresponds solely through official{' '}
                <span className="text-white">@mirexagroup.com</span> email addresses.
              </p>

              <div className="flex flex-wrap gap-3">
                <a
                  href={`mailto:${member.email}?subject=${encodeURIComponent(
                    `Inquiry for ${member.name}`
                  )}`}
                  className="zenvora-btn zenvora-btn-primary min-h-[44px] px-6 py-3"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Email {member.email}</span>
                </a>
                <a
                  href="#/film-and-tv"
                  className="zenvora-btn zenvora-btn-outline min-h-[44px] px-6 py-3"
                >
                  <span>Explore Film &amp; TV</span>
                </a>
              </div>

              {(memberBooks.length > 0 || memberAuthors.length > 0) && (
                <div className="border-t border-white/10 pt-8 space-y-6">
                  {memberBooks.length > 0 && (
                    <div className="space-y-3">
                      <p className="aod-mono-xs text-[#FFA200]">Represented Titles</p>
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                        {memberBooks.map((book) => (
                          <a
                            key={book.id}
                            href={`#/books/${book.id}`}
                            className="group flex items-center gap-3 rounded-[3px] border border-white/10 bg-[#181818] p-3 hover:border-[#FFA200] transition-colors"
                          >
                            <img
                              src={book.coverUrl}
                              alt={book.title}
                              referrerPolicy="no-referrer"
                              className="h-16 w-11 shrink-0 rounded-[2px] object-cover"
                            />
                            <div className="min-w-0">
                              <p className="aod-small-body text-white truncate group-hover:text-[#FFA200] transition-colors">
                                {book.title}
                              </p>
                              <p className="aod-mono-xs text-[#8E8E8E] truncate">
                                {book.authorName}
                              </p>
                            </div>
                          </a>
                        ))}
                      </div>
                    </div>
                  )}

                  {memberAuthors.length > 0 && (
                    <div className="space-y-3">
                      <p className="aod-mono-xs text-[#FFA200]">Represented Authors</p>
                      <div className="flex flex-wrap gap-3">
                        {memberAuthors.map((author) => (
                          <a
                            key={author.id}
                            href={`#/authors/${author.id}`}
                            className="aod-small-body text-[#D4D4D4] underline decoration-white/20 underline-offset-4 hover:text-[#FFA200] hover:decoration-[#FFA200] transition-colors"
                          >
                            {author.name}
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
