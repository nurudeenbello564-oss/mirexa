import React from 'react';
import { ArrowRight } from 'lucide-react';
import { TEAM_MEMBERS } from '../data/catalog';

export const TeamPreviewSection: React.FC = () => {
  const featuredIds = ['eleanor-whitaker', 'jonathan-pierce', 'natalie-brooks', 'marcus-holloway'];
  const featuredLeadership = featuredIds
    .map((id) => TEAM_MEMBERS.find((m) => m.id === id))
    .filter((m): m is NonNullable<typeof m> => Boolean(m));

  return (
    <section className="border-b border-white/10 bg-[#0B0B0B] py-20 md:py-24">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="aod-mono-s text-[#FFA200]">Our Team</p>
            <h2 className="mt-3 text-balance aod-section-title text-white">
              Rights &amp; literary representation.
            </h2>
          </div>

          <a
            href="#/team"
            className="zenvora-btn zenvora-btn-outline min-h-[44px] self-start px-6 py-3 sm:self-auto"
          >
            <span>Explore Our Team</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {featuredLeadership.map((member) => (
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
              <h3 className="mt-4 text-[20px] font-normal leading-snug tracking-[-0.02em] text-white group-hover:text-[#FFA200] transition-colors">
                {member.name}
              </h3>
              <p className="mt-1 aod-mono-xs text-[#FFA200] leading-relaxed">{member.role}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
