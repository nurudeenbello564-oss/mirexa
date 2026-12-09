import React from 'react';
import { TEAM_MEMBERS } from '../data/catalog';
import { PageHero } from './PageHero';

export const TeamPage: React.FC = () => {
  const portraitMembers = TEAM_MEMBERS.filter((m) => Boolean(m.portraitUrl));
  const directoryMembers = TEAM_MEMBERS.filter((m) => !m.portraitUrl);

  return (
    <div className="bg-[#121212] text-white">
      <PageHero
        breadcrumbs={[{ label: 'Home', href: '#/' }, { label: 'Team' }]}
        eyebrow="Our Team"
        title="Our Team"
        description="Literary, film, television, and international rights representatives working across Mirexa Group."
      />

      {/* Portrait Grid matching quirevagroup.com/agents without filter pills */}
      <section className="border-b border-white/10 bg-[#121212] py-16 md:py-24">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {portraitMembers.map((member) => (
              <a
                key={member.id}
                href={`#/team/${member.id}`}
                className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFA200] rounded-sm"
              >
                <div className="aspect-[3/4] w-full overflow-hidden rounded-[3px] bg-[#1D1D1D]">
                  <img
                    src={member.portraitUrl}
                    alt={member.name}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <h2 className="mt-4 text-[22px] font-normal leading-snug tracking-[-0.02em] text-white transition-colors group-hover:text-[#FFA200]">
                  {member.name}
                </h2>
                <p className="mt-1.5 aod-mono-xs text-[#FFA200] leading-relaxed">
                  {member.role}
                </p>
              </a>
            ))}
          </div>

          {/* Typographic Directory Roster below Portraits */}
          <div className="mt-16 border-t border-white/10 pt-8">
            <ul className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
              {directoryMembers.map((member) => (
                <li key={member.id} className="border-b border-white/10">
                  <a
                    href={`#/team/${member.id}`}
                    className="group flex h-full min-h-28 flex-col justify-center gap-2 py-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFA200] rounded-sm"
                  >
                    <h2 className="text-[20px] font-normal leading-relaxed tracking-[-0.015em] text-white transition-colors group-hover:text-[#FFA200]">
                      {member.name}
                    </h2>
                    <p className="aod-small-body text-[#9A9A9A]">{member.role}</p>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
};
