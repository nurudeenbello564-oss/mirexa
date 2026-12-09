import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-white">
      <div className="mx-auto max-w-[1280px] px-6 py-16 md:py-20 lg:px-10">
        {/* Multi-column Footer without forms or social media links */}
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Column 1: Enlarged Mirexa Group Logo & House Summary */}
          <div className="lg:col-span-5 space-y-5">
            <a
              href="#/"
              aria-label="Mirexa Group Home"
              className="inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFA200] rounded-sm"
            >
              <img
                src="/assets/aistudio/Mirexa_Group_Orange_Logo_82790956.png"
                alt="Mirexa Group"
                className="h-20 w-[160px] sm:h-24 sm:w-[192px] object-cover object-[50%_46%]"
              />
            </a>
            <p className="max-w-sm aod-small-body text-[#B3B3B3]">
              Independent publishing and dramatic rights representation across film, television,
              and international print editions.
            </p>
            <p className="aod-mono-xs text-[#8E8E8E]">London · New York · Zurich</p>
          </div>

          {/* Column 2: Quick Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="aod-mono-xs text-[#757575]">Navigation</h3>
            <ul className="space-y-2.5 aod-small-body text-[#D4D4D4]">
              <li>
                <a href="#/" className="hover:text-[#FFA200] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#/books" className="hover:text-[#FFA200] transition-colors">
                  Books
                </a>
              </li>
              <li>
                <a href="#/authors" className="hover:text-[#FFA200] transition-colors">
                  Authors
                </a>
              </li>
              <li>
                <a href="#/team" className="hover:text-[#FFA200] transition-colors">
                  Team
                </a>
              </li>
              <li>
                <a href="#/about" className="hover:text-[#FFA200] transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#/contact" className="hover:text-[#FFA200] transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Divisions & Resources */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="aod-mono-xs text-[#757575]">Divisions</h3>
            <ul className="space-y-2.5 aod-small-body text-[#D4D4D4]">
              <li>
                <a href="#/film-and-tv" className="hover:text-[#FFA200] transition-colors">
                  Television &amp; Film
                </a>
              </li>
              <li>
                <a href="#/international-rights" className="hover:text-[#FFA200] transition-colors">
                  International Rights
                </a>
              </li>
              <li>
                <a href="#/submissions" className="hover:text-[#FFA200] transition-colors">
                  Submissions
                </a>
              </li>
              <li>
                <a href="#/resources/stockists" className="hover:text-[#FFA200] transition-colors">
                  Bookshops
                </a>
              </li>
              <li>
                <a href="#/resources/press" className="hover:text-[#FFA200] transition-colors">
                  Press Kit
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Direct Email Inquiries */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="aod-mono-xs text-[#757575]">Direct Inquiries</h3>
            <ul className="space-y-3 aod-small-body text-[#B3B3B3]">
              <li>
                <span className="block aod-mono-xs text-[#8E8E8E]">General Inquiries</span>
                <a
                  href="mailto:info@mirexagroup.com"
                  className="text-[#FFA200] hover:text-white transition-colors"
                >
                  info@mirexagroup.com
                </a>
              </li>
              <li>
                <span className="block aod-mono-xs text-[#8E8E8E]">International Rights</span>
                <a
                  href="mailto:rights@mirexagroup.com"
                  className="text-[#FFA200] hover:text-white transition-colors"
                >
                  rights@mirexagroup.com
                </a>
              </li>
              <li>
                <span className="block aod-mono-xs text-[#8E8E8E]">Queries &amp; Submissions</span>
                <a
                  href="mailto:queries@mirexagroup.com"
                  className="text-[#FFA200] hover:text-white transition-colors"
                >
                  queries@mirexagroup.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Clean Copyright Bar */}
        <div className="mt-14 border-t border-white/15 pt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between aod-mono-xs text-[#8E8E8E]">
          <p>© 2026 Mirexa Group. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#/resources/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#/resources/terms" className="hover:text-white transition-colors">
              Terms of Use
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
