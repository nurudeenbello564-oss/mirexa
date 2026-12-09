import React from 'react';
import { EDITORIAL_PILLARS } from '../data/catalog';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="border-b border-white/10 bg-[#121212] py-20 md:py-28">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Manifesto Left Column */}
          <div className="lg:col-span-5 space-y-6">
            <p className="aod-mono-s text-[#FFA200]">Editorial Philosophy</p>
            <h2 className="text-balance aod-section-title text-white">
              Publishing as slow architecture.
            </h2>
            <p className="aod-body text-[#B3B3B3]">
              Founded in 2018, Mirexa Group operates on a deliberate editorial rhythm. Rather
              than chasing rapid seasonal volume, our editors collaborate closely with each writer
              from archival research through paper selection and screen adaptation.
            </p>
            <div className="pt-2 flex flex-wrap gap-6 aod-mono-xs text-[#FFA200]">
              <a
                href="#/about"
                className="underline decoration-white/20 underline-offset-8 hover:decoration-[#FFA200] transition-colors"
              >
                About Our House
              </a>
              <a
                href="#/film-and-tv"
                className="underline decoration-white/20 underline-offset-8 hover:decoration-[#FFA200] transition-colors"
              >
                Film &amp; Television
              </a>
              <a
                href="#/international-rights"
                className="underline decoration-white/20 underline-offset-8 hover:decoration-[#FFA200] transition-colors"
              >
                International Rights
              </a>
            </div>
          </div>

          {/* Three Imprint Pillars Right Column */}
          <div className="lg:col-span-7 divide-y divide-white/10 border-y border-white/10">
            {EDITORIAL_PILLARS.map((pillar) => (
              <div
                key={pillar.index}
                className="py-8 first:pt-7 last:pb-7 grid grid-cols-1 gap-3 sm:grid-cols-12 sm:gap-6"
              >
                <div className="sm:col-span-2">
                  <span className="aod-mono-s tabular-nums text-[#FFA200]">
                    {pillar.index}
                  </span>
                </div>
                <div className="sm:col-span-10 space-y-2.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="aod-sub-title text-white">{pillar.title}</h3>
                    <span className="aod-mono-xs text-[#8E8E8E]">{pillar.imprint}</span>
                  </div>
                  <p className="aod-small-body text-[#B3B3B3]">{pillar.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
