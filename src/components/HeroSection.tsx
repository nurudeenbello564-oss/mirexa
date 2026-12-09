import React from 'react';
import { ArrowRight } from 'lucide-react';
import { HERO_IMAGE_URL, PUBLISHING_METRICS } from '../data/catalog';

export const HeroSection: React.FC = () => {
  return (
    <section id="home" className="relative bg-black border-b border-white/10">
      {/* Full-Bleed Cinematic Video Hero with bottom-anchored typography */}
      <div className="relative flex min-h-[calc(100svh-5rem)] w-full flex-col items-center justify-end overflow-hidden px-6 pt-36 pb-10 text-center md:pb-14 lg:px-10 lg:pb-16">
        {/* Background Looping Documentary Reel */}
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          poster={HERO_IMAGE_URL}
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover object-center"
        >
          <source src="/hero-preview.mp4" type="video/mp4" />
        </video>

        {/* Bottom-weighted Contrast Scrim so upper video stays bright and clear */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/15 via-black/35 to-black/90"
        />

        {/* Bottom-Anchored Editorial Foreground */}
        <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center">
          <p className="aod-mono-s text-[#FFA200]">Mirexa Group</p>

          <h1 className="mt-3 text-balance aod-hero-title text-white">
            Every story holds a screen vision.
          </h1>

          <p className="mt-4 max-w-xl aod-body text-[#E5E5E5]">
            Representing authors and rights holders across film, television, and international
            editions.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#/film-and-tv"
              className="zenvora-btn zenvora-btn-primary min-h-[44px] px-7 py-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFA200] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              <span>Explore Film &amp; TV</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <a
              href="#/contact"
              className="zenvora-btn zenvora-btn-light min-h-[44px] px-7 py-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              <span>Discuss a Property</span>
            </a>
          </div>
        </div>
      </div>

      {/* Full-Width House Index Strip */}
      <div className="border-t border-white/10 bg-[#0B0B0B]">
        <div className="mx-auto max-w-[1280px] px-6 py-8 lg:px-10">
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
            {PUBLISHING_METRICS.map((metric) => (
              <div key={metric.label} className="space-y-1.5">
                <div className="aod-sub-title text-[#FFA200] tabular-nums">{metric.value}</div>
                <div className="aod-mono-xs text-[#B3B3B3]">{metric.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
