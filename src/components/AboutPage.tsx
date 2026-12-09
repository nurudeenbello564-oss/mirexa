import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { EDITORIAL_PILLARS, HOUSE_VALUES, PUBLISHING_METRICS } from '../data/catalog';
import { PageHero } from './PageHero';

export const AboutPage: React.FC = () => {
  return (
    <div className="bg-[#121212] text-white">
      <PageHero
        breadcrumbs={[{ label: 'Home', href: '#/' }, { label: 'About' }]}
        eyebrow="About Mirexa Group"
        title="Publishing as slow architecture."
        description="Founded in 2018 across London, New York, and Zurich, Mirexa Group champions enduring books, archival craft, and screen storytelling."
        actions={
          <>
            <a href="#/team" className="zenvora-btn zenvora-btn-primary min-h-[44px] px-6 py-3">
              <span>Meet Our Team</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href="#/submissions"
              className="zenvora-btn zenvora-btn-outline min-h-[44px] px-6 py-3"
            >
              <span>Submissions</span>
            </a>
          </>
        }
      />

      {/* Metrics Ribbon */}
      <section className="border-b border-white/10 bg-[#0B0B0B]">
        <div className="mx-auto max-w-[1280px] px-6 py-10 lg:px-10">
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
            {PUBLISHING_METRICS.map((metric) => (
              <div key={metric.label} className="space-y-1.5">
                <div className="aod-sub-title text-[#FFA200] tabular-nums">{metric.value}</div>
                <div className="aod-mono-xs text-[#B3B3B3]">{metric.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Manifesto & Pillars */}
      <section className="border-b border-white/10 bg-[#121212] py-16 md:py-24">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5 space-y-6">
              <p className="aod-mono-s text-[#FFA200]">Our House Manifesto</p>
              <h2 className="text-balance aod-section-title text-white">
                Built for readers who return.
              </h2>
              <p className="aod-body text-[#B3B3B3]">
                Rather than chasing rapid seasonal volume, our editors collaborate closely with
                every writer from archival research and structural revision through paper selection,
                translation licensing, and documentary adaptation.
              </p>
              <div className="pt-2 flex flex-wrap gap-5 aod-mono-xs text-[#FFA200]">
                <a
                  href="#/film-and-tv"
                  className="underline decoration-white/20 underline-offset-8 hover:decoration-[#FFA200] transition-colors"
                >
                  Film &amp; Television Slate
                </a>
                <a
                  href="#/international-rights"
                  className="underline decoration-white/20 underline-offset-8 hover:decoration-[#FFA200] transition-colors"
                >
                  International Rights Desk
                </a>
                <a
                  href="#/resources/stockists"
                  className="underline decoration-white/20 underline-offset-8 hover:decoration-[#FFA200] transition-colors"
                >
                  Independent Bookshops
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 divide-y divide-white/10 border-y border-white/10">
              {EDITORIAL_PILLARS.map((pillar) => (
                <div
                  key={pillar.index}
                  className="py-8 first:pt-7 last:pb-7 grid grid-cols-1 gap-3 sm:grid-cols-12 sm:gap-6"
                >
                  <div className="sm:col-span-2">
                    <span className="aod-mono-s tabular-nums text-[#FFA200]">{pillar.index}</span>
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

      {/* Six Institutional Values */}
      <section className="border-b border-white/10 bg-[#0B0B0B] py-16 md:py-24">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <div className="max-w-2xl mb-12">
            <p className="aod-mono-s text-[#FFA200]">Our Values</p>
            <h2 className="mt-3 text-balance aod-section-title text-white">
              How every edition is shaped.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {HOUSE_VALUES.map((val) => (
              <div
                key={val.index}
                className="rounded-md border border-white/10 bg-[#181818] p-6 space-y-3"
              >
                <span className="block aod-mono-s tabular-nums text-[#FFA200]">{val.index}</span>
                <h3 className="aod-sub-title text-white">{val.title}</h3>
                <p className="aod-small-body text-[#B3B3B3] leading-relaxed">{val.summary}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-8">
            <p className="aod-body text-[#B3B3B3]">
              Explore our catalog, meet our authors, or get in touch with an acquiring editor.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="#/books" className="zenvora-btn zenvora-btn-outline min-h-[42px] px-5 py-2.5">
                <span>Books Catalog</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href="#/authors"
                className="zenvora-btn zenvora-btn-outline min-h-[42px] px-5 py-2.5"
              >
                <span>Authors Roster</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a href="#/contact" className="zenvora-btn zenvora-btn-light min-h-[42px] px-5 py-2.5">
                <span>Contact Us</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
