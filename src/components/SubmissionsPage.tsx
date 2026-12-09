import React from 'react';
import { ArrowRight, Mail } from 'lucide-react';
import { PageHero } from './PageHero';

export const SubmissionsPage: React.FC = () => {
  return (
    <div className="bg-[#121212] text-white">
      <PageHero
        breadcrumbs={[
          { label: 'Home', href: '#/' },
          { label: 'Submissions' },
        ]}
        eyebrow="Submissions"
        title="Submission Instructions"
        description="We currently welcome queries only by email."
        actions={
          <a href="#/team" className="zenvora-btn zenvora-btn-outline min-h-[44px] px-5 py-3">
            <span>View Our Team</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        }
      />

      <section className="border-b border-white/10 bg-[#121212] py-16 md:py-24">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <div className="max-w-3xl space-y-6">
            <p className="aod-body text-[#D4D4D4] leading-relaxed">
              Please specify the first and last name of the representative to whom you are
              submitting, along with the category and genre of your work in the subject line. Send
              your query letter and opening pages directly in the body of your email.
            </p>

            <p className="aod-small-body text-[#B3B3B3] leading-relaxed">
              For adult fiction, include a query letter and approximately the first 25 pages. For
              young adult fiction, include a query letter and the opening chapter. For non-fiction
              proposals, please send a query letter and overview.
            </p>

            <div className="mt-8 divide-y divide-white/10 border-y border-white/10">
              <div className="py-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="aod-mono-xs text-[#FFA200]">Query Letters</p>
                  <p className="mt-1 aod-small-body text-[#B3B3B3]">
                    For query letters and agent inquiries
                  </p>
                </div>
                <a
                  href="mailto:queries@mirexagroup.com"
                  className="inline-flex items-center gap-2 aod-small-body text-[#FFA200] hover:text-white transition-colors"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>queries@mirexagroup.com</span>
                </a>
              </div>

              <div className="py-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="aod-mono-xs text-[#FFA200]">Manuscript Submissions</p>
                  <p className="mt-1 aod-small-body text-[#B3B3B3]">
                    For requested manuscripts and general submissions
                  </p>
                </div>
                <a
                  href="mailto:submission@mirexagroup.com"
                  className="inline-flex items-center gap-2 aod-small-body text-[#FFA200] hover:text-white transition-colors"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>submission@mirexagroup.com</span>
                </a>
              </div>
            </div>

            <div className="pt-4 flex flex-wrap gap-3">
              <a
                href="#/film-and-tv"
                className="zenvora-btn zenvora-btn-primary min-h-[44px] px-6 py-3"
              >
                <span>Explore Film &amp; TV</span>
              </a>
              <a
                href="#/contact"
                className="zenvora-btn zenvora-btn-outline min-h-[44px] px-6 py-3"
              >
                <span>Discuss a Property</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
