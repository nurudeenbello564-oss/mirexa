import React, { useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import type { AppRoute } from '../lib/router';

interface HeaderProps {
  currentRoute: AppRoute;
}

const NAV_ITEMS = [
  { label: 'Home', href: '#/', routeNames: ['home'] },
  { label: 'Books', href: '#/books', routeNames: ['books', 'book-detail'] },
  { label: 'Authors', href: '#/authors', routeNames: ['authors', 'author-detail'] },
  { label: 'Team', href: '#/team', routeNames: ['team', 'team-detail'] },
  { label: 'About', href: '#/about', routeNames: ['about', 'film-and-tv', 'international-rights'] },
  { label: 'Contact', href: '#/contact', routeNames: ['contact'] },
];

export const Header: React.FC<HeaderProps> = ({ currentRoute }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0A0A0A]/92 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-[1280px] items-center justify-between gap-6 px-6 lg:px-10">
        {/* Zone 1: Brand logo */}
        <a
          href="#/"
          aria-label="Mirexa Group Home"
          className="inline-flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFA200] rounded-sm"
        >
          <img
            src="/assets/aistudio/Mirexa_Group_Orange_Logo_82790956.png"
            alt="Mirexa Group"
            className="h-14 w-[112px] sm:h-16 sm:w-[128px] object-cover object-[50%_46%]"
          />
        </a>

        {/* Zone 2: Visible desktop navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-6 lg:gap-7 aod-mono-s text-[#B3B3B3]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = item.routeNames.includes(currentRoute.name);
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#FFA200] after:absolute after:inset-x-0 after:bottom-0 after:h-[1px] after:origin-left after:bg-[#FFA200] after:transition-transform after:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFA200] rounded-sm ${
                  isActive
                    ? 'text-[#FFA200] after:scale-x-100'
                    : 'after:scale-x-0 hover:after:scale-x-100'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Primary CTA link + responsive mobile trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#/contact"
            className="hidden md:inline-flex zenvora-btn zenvora-btn-primary px-5 py-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFA200] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0A]"
          >
            <span>Discuss a Property</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex md:hidden items-center justify-center h-11 w-11 rounded-full border border-white/20 bg-[#181818] text-white transition-colors hover:border-[#FFA200] hover:text-[#FFA200] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFA200] cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-white/10 bg-[#0D0D0D] px-6 py-5">
          <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
            {[
              ...NAV_ITEMS,
              { label: 'Film & TV', href: '#/film-and-tv', routeNames: ['film-and-tv'] },
              {
                label: 'International Rights',
                href: '#/international-rights',
                routeNames: ['international-rights'],
              },
              { label: 'Submissions', href: '#/submissions', routeNames: ['submissions'] },
            ].map((item) => {
              const isActive = item.routeNames.includes(currentRoute.name);
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex min-h-[44px] items-center aod-mono-s border-b border-white/10 last:border-b-0 transition-colors ${
                    isActive ? 'text-[#FFA200]' : 'text-white hover:text-[#FFA200]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
          <div className="pt-4">
            <a
              href="#/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full min-h-[44px] zenvora-btn zenvora-btn-primary px-5 py-3"
            >
              <span>Discuss a Property</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
